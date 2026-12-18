import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ewe_n-bdo.css';
import '../../css/h/hx_kzf0ij.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ewe_n-bdo"/><path class="hx_kzf0ij"/></g>`,
		"fallback": "nodo:door-lock",
	});
}

export default Component;
