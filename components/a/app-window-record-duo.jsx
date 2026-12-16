import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g90thne4v.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/s2oyvmb7s.css';
import '../../css/j/jfq1sab3w.css';
import '../../css/o/o827z_x6g.css';
import '../../css/g/guqzo297p.css';
import '../../css/u/u7au90b8v.css';
import '../../css/i/it73vmcph.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g90thne4v secondary"/><g class="dt0cm9dhy primary"><path class="s2oyvmb7s"/><path class="jfq1sab3w"/><path class="o827z_x6g"/><path class="guqzo297p"/><path class="u7au90b8v"/><path class="it73vmcph"/></g>`,
		"fallback": "iconaut:app-window-record-duo",
	});
}

export default Component;
