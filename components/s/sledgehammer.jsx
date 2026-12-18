import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/iytsdgb0w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="iytsdgb0w"/><line x1="10.77" x2="19.36" y1="10.77" y2="19.36"/><line x1="4.73" x2="8.55" y1="9.18" y2="13"/><line x1="9.18" x2="13" y1="4.73" y2="8.55"/></g>`,
		"fallback": "nodo:sledgehammer",
	});
}

export default Component;
