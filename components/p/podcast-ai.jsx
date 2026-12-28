import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/q6ysfxbdj.css';
import '../../css/d/d4i_p5nwz.css';
import '../../css/x/xgujsh3nd.css';
import '../../css/r/rv8l04xyj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="q6ysfxbdj"/><path class="d4i_p5nwz"/><path class="xgujsh3nd"/><path class="rv8l04xyj"/></g>`,
		"fallback": "kubai-line:podcast-ai",
	});
}

export default Component;
