import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rwuxs4bhb.css';
import '../../css/t/tyo3wiffs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rwuxs4bhb"/><path class="tyo3wiffs"/></g>`,
		"fallback": "nodo:font-script",
	});
}

export default Component;
