import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lu56ac1uc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lu56ac1uc"/><line x1="7.5" x2="9" y1="16" y2="16"/><line x1="11.25" x2="12.75" y1="16" y2="16"/><line x1="15" x2="16.5" y1="16" y2="16"/></g>`,
		"fallback": "nodo:factory",
	});
}

export default Component;
