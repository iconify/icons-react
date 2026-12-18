import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/we2dezb7f.css';
import '../../css/s/s0t03ip5j.css';
import '../../css/x/xacetfbmb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="we2dezb7f"/><rect class="s0t03ip5j"/><path class="xacetfbmb"/><line x1="3" x2="21" y1="3" y2="21"/></g>`,
		"fallback": "nodo:headphones-off",
	});
}

export default Component;
