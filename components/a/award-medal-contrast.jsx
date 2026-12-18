import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/ov4rsvgfq.css';
import '../../css/d/denwo6bnr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ov4rsvgfq"/><path class="denwo6bnr"/>`,
		"fallback": "pikaicons:award-medal-contrast",
	});
}

export default Component;
