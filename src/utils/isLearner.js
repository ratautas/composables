import { useUserStore } from '../stores/user';

export function isLearner() {
    const userStore = useUserStore();
    return userStore.user.roles.includes('IS_LEARNER');
}