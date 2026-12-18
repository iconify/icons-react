import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zuk1_bblc.css';
import '../../css/z/zbfmsfbra.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zuk1_bblc"/><rect class="zbfmsfbra"/></g>`,
		"fallback": "nodo:parachute",
	});
}

export default Component;
