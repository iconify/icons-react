import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xukc-uvwd.css';
import '../../css/x/xfvz8zbsm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xukc-uvwd"/><rect class="xfvz8zbsm"/></g>`,
		"fallback": "nodo:asparagus",
	});
}

export default Component;
