import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/u/ucrd6bbtm.css';
import '../../css/w/wt9--5smo.css';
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
		"content": `<g class="jx0p4fbya"><path class="ucrd6bbtm"/><path class="wt9--5smo"/><path class="fb-ml5axb"/><path class="uifm_x2lc"/><path class="g_xbm384g"/></g>`,
		"fallback": "biskit:note",
	});
}

export default Component;
