import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hpjhhq4qn.css';
import '../../css/m/mratnqbbx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="hpjhhq4qn"/><path class="mratnqbbx"/></g>`,
		"fallback": "fmicon:blend-outline",
	});
}

export default Component;
