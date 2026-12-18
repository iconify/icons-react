import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xco9fqbta.css';
import '../../css/o/o4way8uuw.css';
import '../../css/v/v0akqjbxv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="xco9fqbta"/><path class="o4way8uuw"/><path class="v0akqjbxv"/></g>`,
		"fallback": "nodo:step-over",
	});
}

export default Component;
