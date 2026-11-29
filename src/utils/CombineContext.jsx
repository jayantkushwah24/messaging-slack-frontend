export default function CombineContext(...providers) {
  /**
   * this function is used to combine multiple context providers into a single provider.
   * It takes an array of context providers as an argument and returns a new provider that wraps all the provided context providers.
   * @param {Array} providers - An array of context providers to be combined.
   *  @returns {React.Component} A new provider that wraps all the provided context providers.
   */

  return ({ children }) => {
    return providers.reduceRight((accumulator, CurrentProvider) => {
      return <CurrentProvider>{accumulator}</CurrentProvider>;
    }, children);
  };
}
