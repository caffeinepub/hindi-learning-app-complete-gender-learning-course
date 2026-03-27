import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";

module {
  type ActivityResult = {
    activityId : Text;
    correctAnswers : Nat;
    totalAttempts : Nat;
    score : Nat;
    timeSpent : Nat;
  };

  type UserProgress = {
    moduleId : Text;
    completionPercentage : Nat;
    totalScore : Nat;
    activityResults : [ActivityResult];
    attempts : Nat;
    highestScore : Nat;
    timeSpent : Nat;
  };

  type UserProfile = {
    username : Text;
    progress : UserProgress;
    level : Nat;
    achievements : [Text];
    lastActivity : Nat;
  };

  type PronounActivity = {
    id : Text;
    noun : Text;
    correctPronoun : Text;
    examplePhrase : Text;
  };

  type OldActor = {
    userProfiles : Map.Map<Principal, UserProfile>;
  };

  type NewActor = {
    userProfiles : Map.Map<Principal, UserProfile>;
    pronounActivities : Map.Map<Text, PronounActivity>;
  };

  public func run(old : OldActor) : NewActor {
    let newPronounActivities = Map.empty<Text, PronounActivity>();

    let pronounExamples = List.fromArray<PronounActivity>([
      {
        id = "room";
        noun = "कमरा";
        correctPronoun = "मेरा";
        examplePhrase = "मेरा कमरा";
      },
      {
        id = "sari";
        noun = "साड़ी";
        correctPronoun = "मेरी";
        examplePhrase = "मेरी साड़ी";
      },
      {
        id = "river";
        noun = "नदी";
        correctPronoun = "मेरी";
        examplePhrase = "मेरी नदी";
      },
      {
        id = "house";
        noun = "घर";
        correctPronoun = "मेरा";
        examplePhrase = "मेरा घर";
      },
      {
        id = "book";
        noun = "किताब";
        correctPronoun = "मेरी";
        examplePhrase = "मेरी किताब";
      },
    ]);

    for (activity in pronounExamples.values()) {
      newPronounActivities.add(activity.id, activity);
    };

    {
      old with
      pronounActivities = newPronounActivities
    };
  };
};

