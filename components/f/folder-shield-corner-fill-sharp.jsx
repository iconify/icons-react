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
		"content": `<style>.ef_ln_bih {
  fill: currentColor;
  d: path("M12 16v1c-.001.9.165 1.793.49 2.633A.998.998 0 0 1 11.56 21H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h7c.265 0 .52.105.707.293L12.414 5H21a1 1 0 0 1 1 1v5.779a1.002 1.002 0 0 1-1.316.949l-1.667-.556a3 3 0 0 0-2.684.328a5 5 0 0 1-.391.237c-.291.149-.612.263-.942.263a2.99 2.99 0 0 0-3 3m10 0v1c-.001 2.409-1.487 4.011-3.606 4.919a1 1 0 0 1-.788 0C15.487 21.011 14.001 19.409 14 17v-1a1 1 0 0 1 1-1c.883 0 1.72-.349 2.445-.832a1 1 0 0 1 1.11 0c.725.483 1.562.832 2.445.832a1 1 0 0 1 1 1");
}
</style><path class="ef_ln_bih"/>`,
		"fallback": "coolicons:folder-shield-corner-fill-sharp",
	});
}

export default Component;
