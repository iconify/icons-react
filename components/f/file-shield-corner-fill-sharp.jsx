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
		"content": `<style>.racpuacaw {
  fill: currentColor;
  d: path("M12 16v1a6.95 6.95 0 0 0 .916 3.504A1 1 0 0 1 12.048 22H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1h8c.265 0 .52.105.707.293l6 6A1 1 0 0 1 20 9v2.122a1 1 0 0 1-1.25.968a3 3 0 0 0-1.252-.053c-.417.07-.814.228-1.165.463a5 5 0 0 1-.391.237c-.29.149-.612.263-.942.263a2.99 2.99 0 0 0-3 3m1-8h4l-4-4Zm9 8v1c-.001 2.409-1.487 4.011-3.606 4.919a1 1 0 0 1-.788 0C15.487 21.011 14.001 19.409 14 17v-1a1 1 0 0 1 1-1c.883 0 1.72-.349 2.445-.832a1 1 0 0 1 1.11 0c.725.483 1.562.832 2.445.832a1 1 0 0 1 1 1");
}
</style><path class="racpuacaw"/>`,
		"fallback": "coolicons:file-shield-corner-fill-sharp",
	});
}

export default Component;
