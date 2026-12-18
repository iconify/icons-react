import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/yov_p3b2h.css';
import '../../css/c/c3nf1ybqf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="yov_p3b2h"/><path class="c3nf1ybqf"/></g>`,
		"fallback": "kubai-line:arrow-left-right",
	});
}

export default Component;
