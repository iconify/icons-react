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
		"content": `<style>.cavaj5bal {
  fill: currentColor;
  d: path("M36 24a5 5 0 0 1 5 5v1h1a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H30a3 3 0 0 1-3-3V33a3 3 0 0 1 3-3h1v-1a5 5 0 0 1 5-5M24.005 44h-.01l.005-.001zm-.65-39.816c.4-.25.9-.24 1.3 0c8.74 5.341 16.153 6.306 16.244 6.319c.63.08 1.1.61 1.101 1.24v12.259c0 .44-.02.877-.052 1.31a7 7 0 0 0-2.438-2.369v-10.14c-2.41-.45-8.453-1.92-15.505-6.09c-7.052 4.18-13.103 5.64-15.504 6.09v11.199c0 11.519 13.143 16.609 15.504 17.429c.234-.082.573-.208.995-.375V43q0 .366.052.718c-.408.143-.655.22-.697.232c-.118.04-.237.049-.355.049s-.237-.02-.355-.049c-.186-.052-4.435-1.362-8.743-4.42C9.081 35.4 6 30.021 6 24.002V11.743c0-.63.47-1.16 1.1-1.24c.089-.002 7.503-.977 16.255-6.32M36 35a3 3 0 1 0 0 6a3 3 0 0 0 0-6m0-8.5a2.5 2.5 0 0 0-2.5 2.5v1h5v-1a2.5 2.5 0 0 0-2.5-2.5");
}
</style><path class="cavaj5bal"/>`,
		"fallback": "fluent:shield-video-48-regular",
	});
}

export default Component;
