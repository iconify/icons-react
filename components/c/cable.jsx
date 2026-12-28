import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/ow-wh2ugs.css';
import '../../css/y/ytzzre59k.css';
import '../../css/n/nxadvrely.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ow-wh2ugs"/><path class="ytzzre59k"/><path class="nxadvrely"/></g>`,
		"fallback": "kubai-line:cable",
	});
}

export default Component;
