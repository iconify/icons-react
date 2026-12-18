import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/w3zdvhlzo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="w3zdvhlzo"/><line x1="10.5" x2="10.5" y1="12.25" y2="14.5"/><line x1="14" x2="14" y1="12.5" y2="14.5"/></g>`,
		"fallback": "nodo:hand-shaka",
	});
}

export default Component;
