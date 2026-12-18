import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kdxku_wtz.css';
import '../../css/s/shxjwv2xi.css';
import '../../css/u/uoee961up.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="kdxku_wtz"/><path class="shxjwv2xi"/><circle class="uoee961up"/></g>`,
		"fallback": "nodo:lost-and-found",
	});
}

export default Component;
