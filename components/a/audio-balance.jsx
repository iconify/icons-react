import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wq61u6b_z.css';
import '../../css/b/b427wabcl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wq61u6b_z"/><line x1="3" x2="12.75" y1="16" y2="16"/><line x1="17.25" x2="21" y1="16" y2="16"/><circle class="b427wabcl"/></g>`,
		"fallback": "nodo:audio-balance",
	});
}

export default Component;
