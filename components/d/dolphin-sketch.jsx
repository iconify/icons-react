import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/y/yqnhe5btf.css';
import '../../css/a/ave7b2bzu.css';
import '../../css/s/s-t0kccmo.css';
import '../../css/i/ieqw1sidb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="wm-k yqnhe5btf"/><path class="ave7b2bzu wm-a"/><path class="s-t0kccmo wm-k"/><path class="ieqw1sidb wm-a"/></g>`,
		"fallback": "withicons:dolphin-sketch",
	});
}

export default Component;
