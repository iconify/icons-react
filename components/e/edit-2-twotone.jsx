import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/h/huchwmb7m.css';
import '../../css/z/z4d5mzbpr.css';
import '../../css/r/rvfm02bjd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="huchwmb7m"/><path class="z4d5mzbpr"/><path class="rvfm02bjd"/></g>`,
		"fallback": "fmicon:edit-2-twotone",
	});
}

export default Component;
