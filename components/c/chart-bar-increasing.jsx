import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gp_8x1bzb.css';
import '../../css/i/ilqv3bb0i.css';
import '../../css/a/ar6q_hbxa.css';
import '../../css/i/i58dq7vfd.css';
import '../../css/j/jv9_y8bbs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="gp_8x1bzb"><path class="ilqv3bb0i"/><path class="ar6q_hbxa"/><path class="i58dq7vfd"/><path class="jv9_y8bbs"/></g>`,
		"fallback": "kubai-line:chart-bar-increasing",
	});
}

export default Component;
