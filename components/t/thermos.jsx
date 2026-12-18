import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/x7o1r2b7j.css';
import '../../css/m/mrlsfmblc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="x7o1r2b7j"/><rect class="mrlsfmblc"/><line x1="7" x2="17" y1="11.5" y2="11.5"/></g>`,
		"fallback": "nodo:thermos",
	});
}

export default Component;
