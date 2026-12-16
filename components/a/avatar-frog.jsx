import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/n/nznhu0pxp.css';
import '../../css/y/y7xt2hbam.css';
import '../../css/g/gh0h_m9wu.css';
import '../../css/r/rbdp8abbp.css';
import '../../css/t/tmpcjoiij.css';
import '../../css/l/lisx4xbvx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="nznhu0pxp"/><path class="y7xt2hbam"/><path class="gh0h_m9wu wm-shine"/><path class="rbdp8abbp wm-k"/><path class="tmpcjoiij wm-a"/><path class="lisx4xbvx wm-deco"/></g>`,
		"fallback": "withicons-kawaii:avatar-frog",
	});
}

export default Component;
