import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/m_ltjccqm.css';
import '../../css/e/ec9atxbpe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="m_ltjccqm"/><path class="ec9atxbpe"/></g>`,
		"fallback": "fmicon:location-minus-bulk",
	});
}

export default Component;
