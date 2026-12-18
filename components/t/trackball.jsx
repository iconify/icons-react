import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pu4c23bji.css';
import '../../css/p/pdc5y4b1j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pu4c23bji"/><rect class="pdc5y4b1j"/><line x1="17.5" x2="17.5" y1="15" y2="17.5"/></g>`,
		"fallback": "nodo:trackball",
	});
}

export default Component;
