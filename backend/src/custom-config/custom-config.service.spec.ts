import CustomConfigLoader from './custom-config.service';

describe('CustomConfigLoader', () => {
  it('should be defined', () => {
    expect(CustomConfigLoader).toBeDefined();
  });

  it('should return a config object', () => {
    const config = CustomConfigLoader({});
    expect(config).toBeDefined();
  });
});
