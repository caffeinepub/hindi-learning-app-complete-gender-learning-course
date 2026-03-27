import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import List "mo:core/List";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";
import Migration "migration";

(with migration = Migration.run)
actor {
  // Data storage types
  type ActivityResult = {
    activityId : Text;
    correctAnswers : Nat;
    totalAttempts : Nat;
    score : Nat; // 1-3 stars
    timeSpent : Nat; // Time spent on the activity in seconds
  };

  module ActivityResult {
    public func compare(result1 : ActivityResult, result2 : ActivityResult) : Order.Order {
      Text.compare(result1.activityId, result2.activityId);
    };
  };

  type UserProgress = {
    moduleId : Text;
    completionPercentage : Nat;
    totalScore : Nat;
    activityResults : [ActivityResult];
    attempts : Nat; // Number of attempts for the module
    highestScore : Nat; // Highest score achieved in the module
    timeSpent : Nat; // Total time spent on the module in seconds
  };

  type UserProfile = {
    username : Text;
    progress : UserProgress;
    level : Nat;
    achievements : [Text];
    lastActivity : Nat; // Timestamp of the last activity
  };

  type PronounActivity = {
    id : Text;
    noun : Text;
    correctPronoun : Text;
    examplePhrase : Text;
  };

  // State for Access Control initialization
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Store user profiles
  let userProfiles = Map.empty<Principal, UserProfile>();

  // Pronoun activities for Module 3
  let pronounActivities = Map.empty<Text, PronounActivity>();

  // Initialize activity data
  func initializePronounActivities() {
    let pronounExamples : [(Text, PronounActivity)] = [
      (
        "room",
        {
          id = "room";
          noun = "कमरा";
          correctPronoun = "मेरा";
          examplePhrase = "मेरा कमरा";
        },
      ),
      (
        "sari",
        {
          id = "sari";
          noun = "साड़ी";
          correctPronoun = "मेरी";
          examplePhrase = "मेरी साड़ी";
        },
      ),
      (
        "river",
        {
          id = "river";
          noun = "नदी";
          correctPronoun = "मेरी";
          examplePhrase = "मेरी नदी";
        },
      ),
      (
        "house",
        {
          id = "house";
          noun = "घर";
          correctPronoun = "मेरा";
          examplePhrase = "मेरा घर";
        },
      ),
      (
        "book",
        {
          id = "book";
          noun = "किताब";
          correctPronoun = "मेरी";
          examplePhrase = "मेरी किताब";
        },
      ),
    ];

    // Manually add each activity to the Map
    for ((id, activity) in pronounExamples.values()) {
      pronounActivities.add(id, activity);
    };
  };

  // Save/update user progress
  func updateUserProgress(
    caller : Principal,
    moduleId : Text,
    activityId : Text,
    correctAnswers : Nat,
    totalAttempts : Nat,
    score : Nat,
    completionPercentage : Nat,
    timeSpent : Nat,
  ) {
    switch (userProfiles.get(caller)) {
      case (null) {
        let newResult : ActivityResult = {
          activityId;
          correctAnswers;
          totalAttempts;
          score;
          timeSpent;
        };

        let newProgress : UserProgress = {
          moduleId;
          completionPercentage = completionPercentage;
          totalScore = score;
          activityResults = [newResult];
          attempts = 1;
          highestScore = score;
          timeSpent = timeSpent;
        };

        let newProfile : UserProfile = {
          username = "User_" # caller.toText();
          progress = newProgress;
          level = 1;
          achievements = [];
          lastActivity = 0;
        };

        userProfiles.add(caller, newProfile);
      };
      case (?existingProfile) {
        let existingResults = existingProfile.progress.activityResults;
        let filteredResults = existingResults.filter(func(r) { r.activityId != activityId });
        let updatedResults = filteredResults.concat([{
          activityId;
          correctAnswers;
          totalAttempts;
          score;
          timeSpent;
        }]);

        let updatedProgress : UserProgress = {
          moduleId;
          completionPercentage = completionPercentage;
          totalScore = existingProfile.progress.totalScore + score;
          activityResults = updatedResults;
          attempts = existingProfile.progress.attempts + 1;
          highestScore = if (score > existingProfile.progress.highestScore) {
            score;
          } else {
            existingProfile.progress.highestScore;
          };
          timeSpent = existingProfile.progress.timeSpent + timeSpent;
        };

        let updatedProfile : UserProfile = {
          username = existingProfile.username;
          progress = updatedProgress;
          level = existingProfile.level;
          achievements = existingProfile.achievements;
          lastActivity = 0;
        };

        userProfiles.add(caller, updatedProfile);
      };
    };
  };

  // Required: Get caller's user profile
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  // Required: Get specific user's profile (own or admin)
  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  // Required: Save caller's user profile - RESTRICTED to username only
  // Users cannot directly manipulate progress, scores, achievements, or level
  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };

    // Security: Only allow updating username, preserve all other fields
    switch (userProfiles.get(caller)) {
      case (null) {
        // Create new profile with safe defaults
        let newProfile : UserProfile = {
          username = profile.username;
          progress = {
            moduleId = "";
            completionPercentage = 0;
            totalScore = 0;
            activityResults = [];
            attempts = 0;
            highestScore = 0;
            timeSpent = 0;
          };
          level = 1;
          achievements = [];
          lastActivity = 0;
        };
        userProfiles.add(caller, newProfile);
      };
      case (?existingProfile) {
        // Only update username, preserve progress data
        let updatedProfile : UserProfile = {
          username = profile.username;
          progress = existingProfile.progress;
          level = existingProfile.level;
          achievements = existingProfile.achievements;
          lastActivity = existingProfile.lastActivity;
        };
        userProfiles.add(caller, updatedProfile);
      };
    };
  };

  // Public function to save progress
  public shared ({ caller }) func saveUserProgress(
    moduleId : Text,
    activityId : Text,
    correctAnswers : Nat,
    totalAttempts : Nat,
    score : Nat,
    completionPercentage : Nat,
    timeSpent : Nat,
  ) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save progress");
    };
    updateUserProgress(
      caller,
      moduleId,
      activityId,
      correctAnswers,
      totalAttempts,
      score,
      completionPercentage,
      timeSpent,
    );
  };

  // Public function to get user progress
  public query ({ caller }) func getUserProgress() : async ?UserProgress {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view progress");
    };
    switch (userProfiles.get(caller)) {
      case (null) { null };
      case (?profile) { ?profile.progress };
    };
  };

  // Function to get all activity results for a user
  public query ({ caller }) func getActivityResults() : async [ActivityResult] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view activity results");
    };
    switch (userProfiles.get(caller)) {
      case (null) { [] };
      case (?profile) { profile.progress.activityResults.sort<ActivityResult>() };
    };
  };

  // Function to get user score for a specific activity
  public query ({ caller }) func getActivityScore(activityId : Text) : async ?Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view activity scores");
    };
    switch (userProfiles.get(caller)) {
      case (null) { null };
      case (?profile) {
        for (result in profile.progress.activityResults.values()) {
          if (result.activityId == activityId) {
            return ?result.score;
          };
        };
        null;
      };
    };
  };

  // Function to get total module score
  public query ({ caller }) func getTotalModuleScore(moduleId : Text) : async ?Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view module scores");
    };
    switch (userProfiles.get(caller)) {
      case (null) { null };
      case (?profile) {
        if (profile.progress.moduleId == moduleId) {
          ?profile.progress.totalScore;
        } else {
          null;
        };
      };
    };
  };

  // Function to get module completion percentage
  public query ({ caller }) func getModuleCompletionPercentage(moduleId : Text) : async ?Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view module completion percentage");
    };
    switch (userProfiles.get(caller)) {
      case (null) { null };
      case (?profile) {
        if (profile.progress.moduleId == moduleId) {
          ?profile.progress.completionPercentage;
        } else {
          null;
        };
      };
    };
  };

  // Function to get module attempts
  public query ({ caller }) func getModuleAttempts(moduleId : Text) : async ?Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view module attempts");
    };
    switch (userProfiles.get(caller)) {
      case (null) { null };
      case (?profile) {
        if (profile.progress.moduleId == moduleId) {
          ?profile.progress.attempts;
        } else {
          null;
        };
      };
    };
  };

  // Function to get module highest score
  public query ({ caller }) func getModuleHighestScore(moduleId : Text) : async ?Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view module highest score");
    };
    switch (userProfiles.get(caller)) {
      case (null) { null };
      case (?profile) {
        if (profile.progress.moduleId == moduleId) {
          ?profile.progress.highestScore;
        } else {
          null;
        };
      };
    };
  };

  // Function to get module time spent
  public query ({ caller }) func getModuleTimeSpent(moduleId : Text) : async ?Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view module time spent");
    };
    switch (userProfiles.get(caller)) {
      case (null) { null };
      case (?profile) {
        if (profile.progress.moduleId == moduleId) {
          ?profile.progress.timeSpent;
        } else {
          null;
        };
      };
    };
  };
};

