import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xobhbuepa.css';
import '../../css/u/uk7hr0bhv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xobhbuepa"/><line x1="10.5" x2="10.5" y1="6.75" y2="11"/><line x1="14" x2="14" y1="5.5" y2="11"/><line x1="17.5" x2="17.5" y1="7.75" y2="11"/><path class="uk7hr0bhv"/></g>`,
		"fallback": "nodo:hand-shield",
	});
}

export default Component;
