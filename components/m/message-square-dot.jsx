import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/ntpi-9qrx.css';
import '../../css/b/bwouwbcxp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="ntpi-9qrx"/><path class="bwouwbcxp"/></g>`,
		"fallback": "kubai-line:message-square-dot",
	});
}

export default Component;
