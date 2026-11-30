import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/q3wy39b0c.css';
import '../../css/i/i-nd1lbzh.css';
import '../../css/c/c_m8q_hrm.css';
import '../../css/w/ww19_2voa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="q3wy39b0c"/><path class="i-nd1lbzh"/><path class="c_m8q_hrm"/><path class="ww19_2voa"/></g>`,
		"fallback": "kubai-line:metronome",
	});
}

export default Component;
