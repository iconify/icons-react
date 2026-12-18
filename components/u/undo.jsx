import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/whxwjj3op.css';
import '../../css/q/qgwctbbwa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="whxwjj3op"/><path class="qgwctbbwa"/></g>`,
		"fallback": "kubai-line:undo",
	});
}

export default Component;
