import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kh8j08bag.css';
import '../../css/k/kjlt95bum.css';
import '../../css/v/vocmt7b_j.css';
import '../../css/x/x67lcbbta.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="kh8j08bag"/><path class="kjlt95bum"/><path class="vocmt7b_j"/><path class="x67lcbbta"/></g>`,
		"fallback": "kubai-line:cloud-drizzle",
	});
}

export default Component;
