import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kljiqqb_p.css';
import '../../css/c/cmu40vbaw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kljiqqb_p"/><line x1="8.21" x2="13.87" y1="11.31" y2="16.97"/><line x1="10.34" x2="20" y1="20.5" y2="20.5"/><path class="cmu40vbaw"/></g>`,
		"fallback": "nodo:magic-eraser",
	});
}

export default Component;
