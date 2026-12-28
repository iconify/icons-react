import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/w1q0mq68p.css';
import '../../css/s/se4j2stqw.css';
import '../../css/d/d2-_wbaks.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="w1q0mq68p"/><path class="se4j2stqw"/><path class="d2-_wbaks"/></g>`,
		"fallback": "kubai-line:workflow-steps",
	});
}

export default Component;
