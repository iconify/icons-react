import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/z/zoir7accb.css';
import '../../css/u/ubbsm14yh.css';
import '../../css/l/lgf0dc4va.css';
import '../../css/q/q6lk0mb6n.css';
import '../../css/u/u6lcmebpx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="wm-k zoir7accb"/><path class="ubbsm14yh wm-k"/><path class="lgf0dc4va wm-s"/><path class="q6lk0mb6n"/><path class="u6lcmebpx"/></g>`,
		"fallback": "withicons-bauhaus:monitor-play",
	});
}

export default Component;
