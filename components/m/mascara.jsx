import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c1y3hcchc.css';
import '../../css/f/f7_botbqn.css';
import '../../css/t/tc7zqqbrt.css';
import '../../css/h/h4axlfo3k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="c1y3hcchc"/><path class="f7_botbqn"/><rect class="tc7zqqbrt"/><line x1="16" x2="16" y1="10.25" y2="20.75"/><path class="h4axlfo3k"/></g>`,
		"fallback": "nodo:mascara",
	});
}

export default Component;
