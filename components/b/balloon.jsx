import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/yblaxl98y.css';
import '../../css/t/tmqg3ibfq.css';
import '../../css/q/qijcs-byb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="yblaxl98y"/><path class="tmqg3ibfq"/><path class="qijcs-byb"/></g>`,
		"fallback": "kubai-line:balloon",
	});
}

export default Component;
