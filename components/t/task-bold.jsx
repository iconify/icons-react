import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/uzc8o1ozu.css';
import '../../css/v/vdz6-tb5k.css';
import '../../css/a/ai4jn_btu.css';
import '../../css/f/frplk0ben.css';
import '../../css/v/vs0y-6b-t.css';
import '../../css/r/ro1rzz60c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="uzc8o1ozu"/><path class="vdz6-tb5k"/><path class="ai4jn_btu"/><path class="frplk0ben"/><path class="vs0y-6b-t"/><path class="ro1rzz60c"/></g>`,
		"fallback": "fmicon:task-bold",
	});
}

export default Component;
