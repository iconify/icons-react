import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/intt4t6wt.css';
import '../../css/j/jauss5b3v.css';
import '../../css/k/k7tnsacjt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="intt4t6wt"/><path class="jauss5b3v"/><line x1="12" x2="12" y1="17.5" y2="21"/><path class="k7tnsacjt"/></g>`,
		"fallback": "nodo:bladder",
	});
}

export default Component;
