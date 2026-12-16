import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/o16jq-ban.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jidgeobtp.css';
import '../../css/t/tooid_b9u.css';
import '../../css/s/s0s1d2b6q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="o16jq-ban secondary"/><g class="dt0cm9dhy primary"><path class="jidgeobtp"/><path class="tooid_b9u"/><path class="s0s1d2b6q"/></g>`,
		"fallback": "iconaut:canvas-size-duo",
	});
}

export default Component;
