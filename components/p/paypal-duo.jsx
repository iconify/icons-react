import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wr-9hsi8u.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/y-6ule63t.css';
import '../../css/a/aki8wbbny.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="secondary wr-9hsi8u"/><g class="dt0cm9dhy primary"><path class="y-6ule63t"/><path class="aki8wbbny"/></g>`,
		"fallback": "iconaut:paypal-duo",
	});
}

export default Component;
