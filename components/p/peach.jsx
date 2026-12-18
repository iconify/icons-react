import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dhm0ttr0w.css';
import '../../css/v/veg62zrvq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dhm0ttr0w"/><path class="veg62zrvq"/></g>`,
		"fallback": "nodo:peach",
	});
}

export default Component;
