import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u1a30ijvt.css';
import '../../css/h/h18ufpzwr.css';
import '../../css/r/r-ctvfbvp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u1a30ijvt"/><rect class="h18ufpzwr"/><path class="r-ctvfbvp"/></g>`,
		"fallback": "nodo:hot-water-bottle",
	});
}

export default Component;
