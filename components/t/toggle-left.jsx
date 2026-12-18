import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/m4bqtwa7q.css';
import '../../css/m/mozxyeyxv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="m4bqtwa7q"/><path class="mozxyeyxv"/></g>`,
		"fallback": "kubai-line:toggle-left",
	});
}

export default Component;
