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
		"content": `<style>.zgkkrygmp {
  fill: currentColor;
  d: path("M24.005 44h-.01l.005-.001zm-.65-39.816c.4-.25.9-.24 1.3 0c8.74 5.341 16.153 6.306 16.244 6.319c.63.08 1.1.61 1.101 1.24v12.259c0 6.03-3.08 11.4-8.902 15.539c-4.298 3.057-8.557 4.357-8.742 4.41c-.119.039-.238.048-.356.048s-.237-.02-.355-.049c-.186-.052-4.435-1.362-8.743-4.42C9.081 35.4 6 30.021 6 24.002V11.743c0-.63.47-1.16 1.1-1.24c.089-.002 7.503-.977 16.255-6.32m8.279 12.182a1.25 1.25 0 0 0-1.768 0L24 22.232l-5.866-5.866a1.25 1.25 0 0 0-1.768 1.768L22.232 24l-5.866 5.866a1.25 1.25 0 0 0 1.768 1.768L24 25.768l5.866 5.866a1.25 1.25 0 0 0 1.768-1.768L25.768 24l5.866-5.866a1.25 1.25 0 0 0 0-1.768");
}
</style><path class="zgkkrygmp"/>`,
		"fallback": "fluent:shield-dismiss-48-filled",
	});
}

export default Component;
