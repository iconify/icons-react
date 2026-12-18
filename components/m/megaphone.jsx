import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cuq977bhc.css';
import '../../css/i/i2xkj_bvg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cuq977bhc"/><path class="i2xkj_bvg"/></g>`,
		"fallback": "nodo:megaphone",
	});
}

export default Component;
