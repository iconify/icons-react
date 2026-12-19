import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fuax138ui.css';
import '../../css/k/k5ib37bkk.css';
import '../../css/e/ek0py7b_f.css';
import '../../css/b/btpbx_hls.css';
import '../../css/w/wrsyiqdxm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="fuax138ui"/><path class="k5ib37bkk"/><path class="ek0py7b_f"/><path class="btpbx_hls"/><path class="wrsyiqdxm"/></g>`,
		"fallback": "fmicon:magicpen-outline",
	});
}

export default Component;
