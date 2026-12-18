import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jgjjp7t-j.css';
import '../../css/x/x4542lbfl.css';
import '../../css/v/v6eel0bwm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="jgjjp7t-j"/><line x1="3" x2="21" y1="17.5" y2="17.5"/><path class="x4542lbfl"/><line x1="12.5" x2="7.25" y1="10.5" y2="5.25"/><path class="v6eel0bwm"/></g>`,
		"fallback": "nodo:escape-key",
	});
}

export default Component;
