import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nx04eyvbm.css';
import '../../css/g/gd98bsbpb.css';
import '../../css/g/gaq0ebt3q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="nx04eyvbm"/><path class="gd98bsbpb"/><circle class="gaq0ebt3q"/></g>`,
		"fallback": "nodo:rat",
	});
}

export default Component;
