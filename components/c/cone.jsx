import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xsyjbhb_h.css';
import '../../css/t/t0q-fjb3n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xsyjbhb_h"/><path class="t0q-fjb3n"/></g>`,
		"fallback": "nodo:cone",
	});
}

export default Component;
