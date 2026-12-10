import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.f7-m2ybyz {
  fill: currentColor;
  d: path("M16.75 3.5A3.25 3.25 0 0 1 20 6.75v12A3.25 3.25 0 0 1 16.75 22h-8a3.25 3.25 0 0 1-3.25-3.25v-12A3.25 3.25 0 0 1 8.75 3.5zM7.908 20.79q-.014.017-.031.034c.268.113.563.176.873.176h8A2.25 2.25 0 0 0 19 18.75v-12c0-.419-.117-.81-.316-1.146zM8.75 4.5A2.25 2.25 0 0 0 6.5 6.75v12c0 .575.217 1.098.571 1.495l.02-.034l10.89-15.344A2.24 2.24 0 0 0 16.75 4.5zm4.5-3.5c1.202 0 2.317.37 3.24 1H8.75A4.75 4.75 0 0 0 4 6.75v11.74c-.63-.923-1-2.038-1-3.24v-8.5A5.75 5.75 0 0 1 8.75 1z");
}
</style><path class="f7-m2ybyz"/>`,
		"fallback": "fluent:rectangle-portrait-slash-multiple-24-light",
	});
}

export default Component;
