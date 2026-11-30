import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fy7fxg5vy.css';
import '../../css/n/njbj8zzew.css';
import '../../css/l/ls72jobzj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="fy7fxg5vy"/><path class="njbj8zzew"/><path class="ls72jobzj"/></g>`,
		"fallback": "kubai-line:parachute",
	});
}

export default Component;
