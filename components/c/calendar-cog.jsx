import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/q/qc9xxqb_a.css';
import '../../css/v/v0er-xbvb.css';
import '../../css/y/yxdl_tbvm.css';
import '../../css/n/nqgun_bwu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="qc9xxqb_a wm-k"/><path class="v0er-xbvb wm-a"/><path class="yxdl_tbvm"/><path class="nqgun_bwu"/></g>`,
		"fallback": "withicons-bauhaus:calendar-cog",
	});
}

export default Component;
