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
		"content": `<style>.em0fr5xel {
  fill: currentColor;
  d: path("M24.005 44c-.12 0-.24-.02-.36-.05c-.18-.05-4.431-1.36-8.742-4.42C9.08 35.4 6 30.021 6 24.002V11.743c0-.63.47-1.16 1.1-1.24c.07 0 7.492-.97 16.255-6.32c.4-.25.9-.24 1.3 0c8.753 5.35 16.175 6.31 16.245 6.32c.63.08 1.1.61 1.1 1.24v12.259c0 6.03-3.08 11.399-8.903 15.538c-4.3 3.06-8.562 4.36-8.742 4.41c-.12.04-.24.05-.36.05zM8.501 12.803v11.199C8.5 35.52 21.644 40.61 24.005 41.43c2.36-.82 15.504-5.9 15.504-17.428v-11.2c-2.41-.449-8.452-1.919-15.504-6.088c-7.052 4.18-13.104 5.639-15.504 6.089");
}
</style><path class="em0fr5xel"/>`,
		"fallback": "fluent:shield-48-regular",
	});
}

export default Component;
