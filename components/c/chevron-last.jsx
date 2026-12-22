import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hvpci76qz.css';
import '../../css/r/rhvckzbtx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="hvpci76qz"/><path class="rhvckzbtx"/></g>`,
		"fallback": "kubai-line:chevron-last",
	});
}

export default Component;
