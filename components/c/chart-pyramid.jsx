import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tskb5uast.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tskb5uast"/><line x1="9" x2="15" y1="9" y2="9"/><line x1="6" x2="18" y1="14.5" y2="14.5"/></g>`,
		"fallback": "nodo:chart-pyramid",
	});
}

export default Component;
