import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qhs942bcg.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bd74pubrl.css';
import '../../css/i/i0k_qebez.css';
import '../../css/p/p5wrtcb1s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qhs942bcg secondary"/><g class="dt0cm9dhy primary"><path class="bd74pubrl"/><path class="i0k_qebez"/><path class="p5wrtcb1s"/></g>`,
		"fallback": "iconaut:phone-record-duo",
	});
}

export default Component;
