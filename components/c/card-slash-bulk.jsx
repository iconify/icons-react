import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/d-8yxrahw.css';
import '../../css/d/d9nsvwbqd.css';
import '../../css/w/w5e3gjyvp.css';
import '../../css/m/m_9w6bcgr.css';
import '../../css/k/kdv9tjbtp.css';
import '../../css/q/qum921f4i.css';
import '../../css/q/q-l93-bwv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="d-8yxrahw"/><path class="d9nsvwbqd"/><path class="w5e3gjyvp"/><path class="m_9w6bcgr"/><path class="kdv9tjbtp"/><path class="qum921f4i"/><path class="q-l93-bwv"/></g>`,
		"fallback": "fmicon:card-slash-bulk",
	});
}

export default Component;
