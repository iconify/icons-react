import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rq8aiwq_v.css';
import '../../css/o/o1t-8vbus.css';
import '../../css/m/mvfan_bjc.css';
import '../../css/n/n2-88ybnr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="rq8aiwq_v"/><path class="o1t-8vbus"/><path class="mvfan_bjc"/><path class="n2-88ybnr"/></g>`,
		"fallback": "kubai-line:pills",
	});
}

export default Component;
