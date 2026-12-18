import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l613x5b_t.css';
import '../../css/z/zo6znrbad.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="l613x5b_t"/><rect class="zo6znrbad"/></g>`,
		"fallback": "nodo:penalty-card",
	});
}

export default Component;
