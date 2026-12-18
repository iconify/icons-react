import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/zq9kip4cc.css';
import '../../css/b/bg09vebmq.css';
import '../../css/w/wq-xbpbje.css';
import '../../css/q/qa_hil1hx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="zq9kip4cc"/><path class="bg09vebmq"/><path class="wq-xbpbje"/><path class="qa_hil1hx"/></g>`,
		"fallback": "kubai-line:wifi",
	});
}

export default Component;
