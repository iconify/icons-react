import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zyrro36cd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zyrro36cd"/>`,
		"fallback": "biskit:t-shirt",
	});
}

export default Component;
