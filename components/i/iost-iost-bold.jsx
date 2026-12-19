import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p8ejlc39z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="p8ejlc39z"/>`,
		"fallback": "fmicon:iost-iost-bold",
	});
}

export default Component;
