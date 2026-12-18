import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/ud_vd_i3c.css';
import '../../css/c/cak1jf-cd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="12" x2="12" y1="20.5" y2="14"/><path class="ud_vd_i3c"/><path class="cak1jf-cd"/></g>`,
		"fallback": "nodo:arrow-split",
	});
}

export default Component;
