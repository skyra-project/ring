import { container } from '@skyra/http-framework';

container.server.route({
	url: '/',
	method: 'GET',
	handler: () => ({ data: 'Hello world' })
});
