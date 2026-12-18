import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yvllehc_c.css';
import '../../css/e/ejvwunbop.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yvllehc_c"/><circle class="ejvwunbop"/></g>`,
		"fallback": "nodo:toggle-left",
	});
}

export default Component;
