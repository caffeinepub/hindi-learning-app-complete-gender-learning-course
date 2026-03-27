import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { UserProfile, UserProgress, ActivityResult } from '../backend';

export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}

export function useGetUserProgress() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<UserProgress | null>({
    queryKey: ['userProgress'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getUserProgress();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useSaveUserProgress() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: {
      moduleId: string;
      activityId: string;
      correctAnswers: bigint;
      totalAttempts: bigint;
      score: bigint;
      completionPercentage: bigint;
      timeSpent: bigint;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveUserProgress(
        params.moduleId,
        params.activityId,
        params.correctAnswers,
        params.totalAttempts,
        params.score,
        params.completionPercentage,
        params.timeSpent
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['userProgress'] });
      queryClient.invalidateQueries({ queryKey: ['activityResults'] });
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}

export function useGetActivityResults() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<ActivityResult[]>({
    queryKey: ['activityResults'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getActivityResults();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useGetActivityScore(activityId: string) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<bigint | null>({
    queryKey: ['activityScore', activityId],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getActivityScore(activityId);
    },
    enabled: !!actor && !actorFetching,
  });
}
