import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/u/uzkjk6bth.css';
import '../../css/y/yzpq66bij.css';
import '../../css/e/eh-bcmbmm.css';
import '../../css/c/c64hjbcyr.css';
import '../../css/h/hegoi2bak.css';
import '../../css/w/w49ngccqq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="uzkjk6bth"/><path class="yzpq66bij"/><path class="eh-bcmbmm wm-shine"/><path class="c64hjbcyr wm-k"/><path class="hegoi2bak wm-a"/><path class="w49ngccqq wm-deco"/></g>`,
		"fallback": "withicons-kawaii:video-call",
	});
}

export default Component;
