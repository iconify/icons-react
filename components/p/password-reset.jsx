import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xdn7ehbwz.css';
import '../../css/t/tsxra-het.css';
import '../../css/s/spapblb_s.css';
import '../../css/k/k5cuun4bu.css';
import '../../css/f/fpwzl187g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xdn7ehbwz"/><path class="tsxra-het"/><circle class="spapblb_s"/><circle class="k5cuun4bu"/><circle class="fpwzl187g"/></g>`,
		"fallback": "nodo:password-reset",
	});
}

export default Component;
