import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/egsqa1boh.css';
import '../../css/e/eqn-k0jgh.css';
import '../../css/c/caezypbiz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="egsqa1boh"/><path class="eqn-k0jgh"/><path class="caezypbiz"/></g>`,
		"fallback": "nodo:earplugs",
	});
}

export default Component;
