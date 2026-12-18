import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u-djn6b_o.css';
import '../../css/j/jiwu7-btf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u-djn6b_o"/><path class="jiwu7-btf"/><line x1="12" x2="12" y1="11.5" y2="12.75"/><line x1="12" x2="12" y1="17.75" y2="19"/></g>`,
		"fallback": "nodo:bug-bounty",
	});
}

export default Component;
