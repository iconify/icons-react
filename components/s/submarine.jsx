import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/j7_ks5fvo.css';
import '../../css/w/wsv1_ur8a.css';
import '../../css/m/mcql7qdct.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="j7_ks5fvo"/><path class="wsv1_ur8a"/><path class="mcql7qdct"/></g>`,
		"fallback": "kubai-line:submarine",
	});
}

export default Component;
