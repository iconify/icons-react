import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fj7--obdx.css';
import '../../css/a/a1xe22byc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fj7--obdx"/><line x1="9.75" x2="10.25" y1="13" y2="21"/><line x1="14.25" x2="13.75" y1="13" y2="21"/><path class="a1xe22byc"/></g>`,
		"fallback": "nodo:cupcake",
	});
}

export default Component;
