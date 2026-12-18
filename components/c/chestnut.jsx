import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/es1cfybhz.css';
import '../../css/y/ywqpqcckz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="es1cfybhz"/><path class="ywqpqcckz"/></g>`,
		"fallback": "nodo:chestnut",
	});
}

export default Component;
