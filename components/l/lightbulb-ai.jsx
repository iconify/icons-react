import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sui-yxbqb.css';
import '../../css/r/rrl0b8b7n.css';
import '../../css/f/fvd6inbjc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="sui-yxbqb"/><path class="rrl0b8b7n"/><path class="fvd6inbjc"/></g>`,
		"fallback": "kubai-line:lightbulb-ai",
	});
}

export default Component;
