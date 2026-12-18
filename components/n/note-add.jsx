import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/s/sla6kte8i.css';
import '../../css/v/vrx0whbmx.css';
import '../../css/f/fb-ml5axb.css';
import '../../css/u/uifm_x2lc.css';
import '../../css/g/g_xbm384g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="sla6kte8i"/><path class="vrx0whbmx"/><path class="fb-ml5axb"/><path class="uifm_x2lc"/><path class="g_xbm384g"/></g>`,
		"fallback": "biskit:note-add",
	});
}

export default Component;
