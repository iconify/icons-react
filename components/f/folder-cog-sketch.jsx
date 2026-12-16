import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/m/mta0ogbhc.css';
import '../../css/e/eo003ew6s.css';
import '../../css/a/aep6s-bkl.css';
import '../../css/p/pl_0yfcrs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="mta0ogbhc"/><path class="eo003ew6s wm-k"/><path class="aep6s-bkl wm-k"/><path class="pl_0yfcrs wm-s"/></g>`,
		"fallback": "withicons:folder-cog-sketch",
	});
}

export default Component;
