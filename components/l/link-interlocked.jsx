import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/pkl9v4bqq.css';
import '../../css/w/w1fxcfb-k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="pkl9v4bqq"/><path class="w1fxcfb-k"/></g>`,
		"fallback": "vadivam:link-interlocked",
	});
}

export default Component;
