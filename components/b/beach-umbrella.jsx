import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/d-jwwblib.css';
import '../../css/x/xu70dccjf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="d-jwwblib"/><path class="xu70dccjf"/></g>`,
		"fallback": "kubai-line:beach-umbrella",
	});
}

export default Component;
