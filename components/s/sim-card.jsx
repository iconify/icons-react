import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jjlix8_3b.css';
import '../../css/d/daa1q5iho.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jjlix8_3b"/><rect class="daa1q5iho"/><line x1="8" x2="16" y1="14" y2="14"/><line x1="12" x2="12" y1="10" y2="18"/></g>`,
		"fallback": "nodo:sim-card",
	});
}

export default Component;
