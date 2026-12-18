import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z-zqytb9z.css';
import '../../css/j/jve3a9bba.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="z-zqytb9z"/><path class="jve3a9bba"/><line x1="6.25" x2="6.25" y1="9.25" y2="11.75"/></g>`,
		"fallback": "nodo:network-card",
	});
}

export default Component;
