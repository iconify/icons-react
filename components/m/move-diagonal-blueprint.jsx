import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/p/poj7rbibw.css';
import '../../css/b/bd7s4lb_v.css';
import '../../css/g/gi_p70b2p.css';
import '../../css/r/rlm6tx0wc.css';
import '../../css/q/qds5bibak.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="poj7rbibw wm-deco"/><path class="bd7s4lb_v wm-deco"/><path class="gi_p70b2p wm-k"/><path class="rlm6tx0wc wm-a"/><path class="qds5bibak wm-a"/></g>`,
		"fallback": "withicons:move-diagonal-blueprint",
	});
}

export default Component;
