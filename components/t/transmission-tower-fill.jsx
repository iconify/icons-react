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
		"content": `<style>.fggo74bvh {
  fill: currentColor;
  d: path("m5.051 20.684l1-2.999l.001-.002L8.613 10H6a.997.997 0 0 0-1 1v1a1 1 0 0 1-2 0v-1a3 3 0 0 1 3-3h3V5.828a3 3 0 0 1 .879-2.121l.414-.414a2.414 2.414 0 0 1 3.414 0l.414.414A3 3 0 0 1 15 5.828V8h3a3 3 0 0 1 3 3v1a1 1 0 0 1-2 0v-1a1 1 0 0 0-1-1h-2.613l.561 1.682l.001.004l1.999 5.996l.001.003l1 2.999a1.001 1.001 0 0 1-1.898.632L16.279 19H7.721l-.772 2.316a1.001 1.001 0 0 1-1.898-.632M13 8V5.828a1 1 0 0 0-.293-.707l-.414-.414a.414.414 0 0 0-.586 0l-.414.414a1 1 0 0 0-.293.707V8Zm-1 7.764l1.92-3.841L13.279 10h-2.558l-.641 1.923ZM10.382 17l-1.197-2.393L8.387 17Zm3.236 0h1.995l-.798-2.393Z");
}
</style><path class="fggo74bvh"/>`,
		"fallback": "coolicons:transmission-tower-fill",
	});
}

export default Component;
