import { cosmiconfigSync } from 'cosmiconfig';

export default (options: Record<string, any>) => {
  console.log('Loading custom configuration');
  const explorer = cosmiconfigSync('custom-config');
  console.log('Cosmic config explorer setup: ', explorer);
  const searchPaths = options?.searchPaths || [process.cwd()];
  console.log('Searching for configuration in paths: ', ...searchPaths);
  try {
    const result = explorer.search();
    console.log('Configuration search result: ', result);
    if (result && result.config) {
      return result.config;
    } else {
      return {
        url: 'http://localhost:11434',
        model: 'llama2',
        requestOptions: {
          useMMap: true,
          numThread: 6,
          numGpu: 1,
        },
        database: {
          tableName: 'documents',
          columnName: 'matchDocuments',
        },
        extensions: ['.ts', '.js', '.json', '.jsonc', '.md'],
      };
    }
  } catch (error) {
    console.error('Error loading custom configuration: ', error);
  }
};
