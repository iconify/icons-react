import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/u/uljewhbdn.css';
import '../../css/h/hsyqkkihc.css';
import '../../css/y/yowp_hcep.css';
import '../../css/w/wk9iolq9j.css';
import '../../css/w/w49ngccqq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="uljewhbdn"/><path class="hsyqkkihc wm-k"/><path class="wm-a yowp_hcep"/><path class="wk9iolq9j wm-s"/><path class="w49ngccqq wm-deco"/></g>`,
		"fallback": "withicons-kawaii:watermelon",
	});
}

export default Component;
