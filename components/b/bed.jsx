import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/c/c462w-vxo.css';
import '../../css/h/h2vnma29s.css';
import '../../css/b/by2-m-los.css';
import '../../css/z/z-51rkbig.css';
import '../../css/w/w49ngccqq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="c462w-vxo"/><path class="h2vnma29s wm-shine"/><path class="by2-m-los wm-k"/><path class="wm-a z-51rkbig"/><path class="w49ngccqq wm-deco"/></g>`,
		"fallback": "withicons-kawaii:bed",
	});
}

export default Component;
