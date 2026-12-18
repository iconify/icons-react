import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wdim1j-jj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wdim1j-jj"/><line x1="6.75" x2="9.75" y1="16.5" y2="16.5"/><line x1="14.25" x2="17.25" y1="16.5" y2="16.5"/></g>`,
		"fallback": "nodo:chromosome",
	});
}

export default Component;
