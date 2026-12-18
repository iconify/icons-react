import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c_ydd0t0j.css';
import '../../css/o/olxajccuy.css';
import '../../css/p/paq_yxxtl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="c_ydd0t0j"/><path class="olxajccuy"/><path class="paq_yxxtl"/></g>`,
		"fallback": "nodo:tree-stump",
	});
}

export default Component;
