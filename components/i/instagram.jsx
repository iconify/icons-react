import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sxh27dvub.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sxh27dvub"/>`,
		"fallback": "pikaicons:instagram",
	});
}

export default Component;
