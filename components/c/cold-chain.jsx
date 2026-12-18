import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/olby6qb0l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="olby6qb0l"/><line x1="12" x2="12" y1="12.5" y2="18"/><line x1="14.38" x2="9.62" y1="13.88" y2="16.63"/><line x1="14.38" x2="9.62" y1="16.63" y2="13.88"/></g>`,
		"fallback": "nodo:cold-chain",
	});
}

export default Component;
