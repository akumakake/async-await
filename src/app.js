import GameSavingLoader from './js/GameSavingLoader';

(async () => {
  try {
    const saving = await GameSavingLoader.load();
    console.log('Game saving loaded successfully:');
    console.log(saving);
  } catch (error) {
    console.error('Error loading game saving:');
    console.error(error.message);
  }
})();
