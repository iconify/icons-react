import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u2za87bvg.css';
import '../../css/y/yoa7hutwe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u2za87bvg"/><path class="yoa7hutwe"/></g>`,
		"fallback": "nodo:tornado-alert",
	});
}

export default Component;
