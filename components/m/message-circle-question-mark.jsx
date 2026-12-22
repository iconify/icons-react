import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/k/kvav5wb3s.css';
import '../../css/i/icz7v-s9q.css';
import '../../css/z/zmro2jo8y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="kvav5wb3s"/><path class="icz7v-s9q"/><path class="zmro2jo8y"/></g>`,
		"fallback": "matita:message-circle-question-mark",
	});
}

export default Component;
