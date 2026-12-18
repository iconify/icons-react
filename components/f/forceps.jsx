import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kncb5xbva.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kncb5xbva"/><line x1="9.78" x2="13.38" y1="10.62" y2="14.22"/></g>`,
		"fallback": "nodo:forceps",
	});
}

export default Component;
