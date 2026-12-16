import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/r/roesr2bch.css';
import '../../css/w/wo0uzib6g.css';
import '../../css/s/sh-t1obwe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="roesr2bch wm-k"/><path class="wm-a wo0uzib6g"/><path class="sh-t1obwe wm-s"/></g>`,
		"fallback": "withicons:users-x-gloss",
	});
}

export default Component;
