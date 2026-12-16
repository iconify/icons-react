import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/l/l691hccpz.css';
import '../../css/x/xfz-wcbkx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="l691hccpz wm-k"/><path class="wm-a xfz-wcbkx"/></g>`,
		"fallback": "withicons-bauhaus:list-video",
	});
}

export default Component;
