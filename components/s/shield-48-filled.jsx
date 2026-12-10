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
		"content": `<style>.k57o2u31j {
  fill: currentColor;
  d: path("M24.005 44c-.12 0-.24-.02-.36-.05c-.18-.05-4.431-1.36-8.742-4.42C9.08 35.4 6 30.021 6 24.002V11.743c0-.63.47-1.16 1.1-1.24c.07 0 7.492-.97 16.255-6.32c.4-.25.9-.24 1.3 0c8.753 5.35 16.175 6.31 16.245 6.32c.63.08 1.1.61 1.1 1.24v12.259c0 6.03-3.08 11.399-8.903 15.538c-4.3 3.06-8.562 4.36-8.742 4.41c-.12.04-.24.05-.36.05z");
}
</style><path class="k57o2u31j"/>`,
		"fallback": "fluent:shield-48-filled",
	});
}

export default Component;
