import { useUserStore } from '../stores/user';

export function isLearner() {
    const userStore = useUserStore();
    return userStore.user.roles.includes('IS_LEARNER');
}

export function getMenuEntries() {
    return [
        { id: 1, name: 'Item 1', isVisible: isLearner() },
        { id: 2, name: 'Item 2', isVisible: true },
        { id: 3, name: 'Item 3', isVisible: !isLearner() },
    ]
}