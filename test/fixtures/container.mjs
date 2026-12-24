// Explicit ESM container — default export
import { asValue, createContainer } from 'awilix';

const container = createContainer();
container.register({ mode: asValue('esm-default') });
export default container;
