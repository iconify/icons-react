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
		"content": `<style>.omiv5_w9a {
  fill: currentColor;
  d: path("m4.386 5.972l-.709-.709A4.98 4.98 0 0 1 7 4h10c1.228 0 2.406.445 3.323 1.263l-4.03 4.03C15.73 9.854 14.762 10 14 10h-4c-.762 0-1.73-.146-2.293-.707Zm-1.917.911l3.824 3.824C7.256 11.668 8.678 12 10 12h4q.412.001.82-.044a6.9 6.9 0 0 1 2.211-.717q.369-.226.676-.532l3.824-3.824c.31.664.47 1.384.469 2.117v2.859a1 1 0 0 1-1.439.898a5.8 5.8 0 0 0-3.078-.568a5.8 5.8 0 0 0-2.928 1.103a5.7 5.7 0 0 0-1.938 2.457a5.73 5.73 0 0 0-.389 3.104a.998.998 0 0 1-.989 1.147H7a5 5 0 0 1-5-5V9c0-.733.158-1.453.469-2.117m18.852 13.024l1.386 1.386a.999.999 0 1 1-1.414 1.414l-1.386-1.386a3.83 3.83 0 1 1 1.414-1.414m-2.028-.614a1.829 1.829 0 1 0-2.587-2.586a1.829 1.829 0 0 0 2.587 2.586");
}
</style><path class="omiv5_w9a"/>`,
		"fallback": "coolicons:mail-search-corner-fill-round",
	});
}

export default Component;
