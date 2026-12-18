import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u1w6hwb3q.css';
import '../../css/d/dn3m4sbxq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="u1w6hwb3q"/><path class="dn3m4sbxq"/></g>`,
		"fallback": "nodo:theodolite",
	});
}

export default Component;
