import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/u/ugcx-vh9i.css';
import '../../css/e/e2uigiguv.css';
import '../../css/r/r1z98_h2f.css';
import '../../css/p/pccc3ubke.css';
import '../../css/z/zuobwpbou.css';
import '../../css/g/ghcq3vt4r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="ugcx-vh9i"/><path class="e2uigiguv"/><path class="r1z98_h2f wm-shine"/><path class="pccc3ubke wm-k"/><path class="wm-a zuobwpbou"/><path class="ghcq3vt4r wm-deco"/></g>`,
		"fallback": "withicons-kawaii:avatar-owl",
	});
}

export default Component;
