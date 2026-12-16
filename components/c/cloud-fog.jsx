import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/exwrc0-ch.css';
import '../../css/d/dq1m3rpjb.css';
import '../../css/w/wf01o8thm.css';
import '../../css/l/lxolf1b0m.css';
import '../../css/n/nkahwwb3i.css';
import '../../css/j/j2aqdjb6g.css';
import '../../css/y/y1ugr5num.css';
import '../../css/e/e32x17b0x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="exwrc0-ch"><path class="dq1m3rpjb wm-shadow"/><path class="wf01o8thm wm-shadow"/><path class="lxolf1b0m wm-a"/><path class="nkahwwb3i wm-shadow"/><path class="j2aqdjb6g wm-k"/><path class="wm-a y1ugr5num"/><path class="e32x17b0x wm-a"/></g>`,
		"fallback": "withicons-brutal:cloud-fog",
	});
}

export default Component;
