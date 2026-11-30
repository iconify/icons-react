import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/e9-h1kbyq.css';
import '../../css/y/ymwl7acyl.css';
import '../../css/y/y03vlnnjl.css';
import '../../css/a/audkxyycj.css';
import '../../css/m/mkdhgjzem.css';
import '../../css/o/oj9x4eb5z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="e9-h1kbyq"/><path class="ymwl7acyl"/><path class="y03vlnnjl"/><path class="audkxyycj"/><path class="mkdhgjzem"/><path class="oj9x4eb5z"/></g>`,
		"fallback": "kineticons:arrow-down-line-duotone",
	});
}

export default Component;
