// ESM container — named { container } export
import { asValue, createContainer } from 'awilix';

const container = createContainer();
container.register({ mode: asValue('esm-named') });

export { container };
