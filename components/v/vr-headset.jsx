import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/c/chm41kb4l.css';
import '../../css/k/ke34e_b_t.css';
import '../../css/b/bnokdnb1z.css';
import '../../css/i/ifyfrabkv.css';
import '../../css/i/i49wp7b0m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="chm41kb4l"/><path class="ke34e_b_t wm-shine"/><path class="bnokdnb1z wm-k"/><path class="ifyfrabkv wm-a"/><path class="i49wp7b0m wm-deco"/></g>`,
		"fallback": "withicons-kawaii:vr-headset",
	});
}

export default Component;
