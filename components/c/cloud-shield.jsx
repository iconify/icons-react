import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lxom_vlok.css';
import '../../css/u/uk7hr0bhv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lxom_vlok"/><path class="uk7hr0bhv"/></g>`,
		"fallback": "nodo:cloud-shield",
	});
}

export default Component;
