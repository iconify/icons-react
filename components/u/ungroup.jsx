import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tho282b0a.css';
import '../../css/t/t9slx3bfi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="tho282b0a"/><path class="t9slx3bfi"/></g>`,
		"fallback": "kubai-line:ungroup",
	});
}

export default Component;
