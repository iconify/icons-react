import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/ejn0bzb9l.css';
import '../../css/r/r-bupbbnj.css';
import '../../css/q/q63_-cb_u.css';
import '../../css/w/wni4_d6bi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ejn0bzb9l"/><path class="r-bupbbnj"/><path class="q63_-cb_u"/><path class="wni4_d6bi"/></g>`,
		"fallback": "kubai-line:book-a",
	});
}

export default Component;
