import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tjmgi4b-w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="19" x2="14" y1="2.71" y2="11.37"/><path class="tjmgi4b-w"/><line x1="9.38" x2="15.87" y1="11.87" y2="15.62"/><line x1="11.11" x2="8.18" y1="12.87" y2="16.95"/><line x1="14.14" x2="12.07" y1="14.62" y2="19.2"/></g>`,
		"fallback": "nodo:broom",
	});
}

export default Component;
