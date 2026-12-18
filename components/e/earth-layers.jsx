import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k17urnbuc.css';
import '../../css/q/qgvifgbek.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="k17urnbuc"/><path class="qgvifgbek"/></g>`,
		"fallback": "nodo:earth-layers",
	});
}

export default Component;
