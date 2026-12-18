import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hcecwib7p.css';
import '../../css/b/biacojbzy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hcecwib7p"/><path class="biacojbzy"/><line x1="13.5" x2="13.5" y1="10" y2="16"/></g>`,
		"fallback": "nodo:service-dog",
	});
}

export default Component;
