import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/h0yz0aboo.css';
import '../../css/g/gw_-mbksy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="h0yz0aboo"/><path class="gw_-mbksy"/></g>`,
		"fallback": "nodo:weather-map",
	});
}

export default Component;
