import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cmmg307ey.css';
import '../../css/n/n8eb0i69z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="cmmg307ey"/><path class="n8eb0i69z"/><line x1="2.5" x2="18.5" y1="11.5" y2="11.5"/><line x1="5.5" x2="8.5" y1="16.5" y2="16.5"/></g>`,
		"fallback": "nodo:credit-cards",
	});
}

export default Component;
