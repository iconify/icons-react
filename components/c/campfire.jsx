import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/g5yff37tw.css';
import '../../css/d/d27c8p7en.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="g5yff37tw"/><path class="d27c8p7en"/></g>`,
		"fallback": "kubai-line:campfire",
	});
}

export default Component;
