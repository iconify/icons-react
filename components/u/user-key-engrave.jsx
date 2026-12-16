import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/i/is7p6owsa.css';
import '../../css/q/qm39cwopb.css';
import '../../css/u/ucoc9gb0v.css';
import '../../css/l/ljeitrr-k.css';
import '../../css/l/lh2tmfb_f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="is7p6owsa wm-k"/><path class="qm39cwopb wm-s"/><path class="ucoc9gb0v wm-shadow"/><path class="ljeitrr-k wm-k"/><path class="lh2tmfb_f wm-s"/></g>`,
		"fallback": "withicons:user-key-engrave",
	});
}

export default Component;
