import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/vebul7brs.css';
import '../../css/c/cpkd4wbtz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="vebul7brs"/><path class="cpkd4wbtz"/></g>`,
		"fallback": "kubai-line:cone",
	});
}

export default Component;
