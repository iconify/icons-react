import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rhvckzbtx.css';
import '../../css/e/enff0yb-m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="rhvckzbtx"/><path class="enff0yb-m"/></g>`,
		"fallback": "kubai-line:chevrons-right",
	});
}

export default Component;
