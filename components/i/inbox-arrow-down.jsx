import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zjn9e8hwv.css';
import '../../css/m/mj0v89l2u.css';
import '../../css/w/wt58-p5bi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="zjn9e8hwv"/><path class="mj0v89l2u"/><path class="wt58-p5bi"/></g>`,
		"fallback": "kubai-line:inbox-arrow-down",
	});
}

export default Component;
