import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/i/ianramewh.css';
import '../../css/p/pbj3bhbrt.css';
import '../../css/y/y13wmab6g.css';
import '../../css/d/dw6ivcb7j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="ianramewh wm-a"/><path class="pbj3bhbrt wm-k"/><path class="wm-a y13wmab6g"/><path class="dw6ivcb7j wm-s"/></g>`,
		"fallback": "withicons:monitor-play-sketch",
	});
}

export default Component;
