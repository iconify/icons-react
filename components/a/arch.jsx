import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/ktu5bdu_b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ktu5bdu_b"/><line x1="3.5" x2="9" y1="11" y2="11"/><line x1="15" x2="20.5" y1="11" y2="11"/></g>`,
		"fallback": "nodo:arch",
	});
}

export default Component;
