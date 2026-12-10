import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.x-d96cb_u {
  fill: currentColor;
  d: path("M24.005 44h-.01l.005-.001zm-.65-39.816c.4-.25.9-.24 1.3 0c8.74 5.342 16.155 6.306 16.244 6.319c.63.08 1.101.61 1.101 1.24v12.259c0 6.03-3.08 11.4-8.902 15.539c-4.299 3.058-8.558 4.358-8.742 4.41c-.119.039-.238.048-.356.048s-.237-.02-.355-.049c-.185-.051-4.434-1.362-8.743-4.42C9.081 35.4 6 30.021 6 24.002V11.743c0-.63.47-1.16 1.1-1.24c.089-.002 7.503-.977 16.255-6.32m.65 2.53c-7.052 4.18-13.103 5.639-15.504 6.089v11.199c0 11.519 13.143 16.609 15.504 17.429c2.36-.82 15.505-5.9 15.505-17.43V12.804c-2.41-.45-8.453-1.92-15.505-6.09m5.861 9.652a1.25 1.25 0 0 1 1.768 1.768L25.768 24l5.866 5.866a1.25 1.25 0 0 1-1.768 1.768L24 25.768l-5.866 5.866a1.25 1.25 0 0 1-1.768-1.768L22.232 24l-5.866-5.866a1.25 1.25 0 0 1 1.768-1.768L24 22.232z");
}
</style><path class="x-d96cb_u"/>`,
		"fallback": "fluent:shield-dismiss-48-regular",
	});
}

export default Component;
