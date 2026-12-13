import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hj1hlwbdw.css';
import '../../css/l/ltsioszan.css';
import '../../css/h/h0lwinyjc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="hj1hlwbdw"/><path class="ltsioszan"/><path class="h0lwinyjc"/></g>`,
		"fallback": "iconaut:xbox",
	});
}

export default Component;
