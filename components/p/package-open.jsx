import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/stlc8pbzs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="stlc8pbzs"/><line x1="10.5" x2="13.5" y1="14" y2="14"/></g>`,
		"fallback": "nodo:package-open",
	});
}

export default Component;
