import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/q2oe92bfx.css';
import '../../css/i/ims1dfb-q.css';
import '../../css/r/r43ne_64v.css';
import '../../css/s/sxoyl-lct.css';
import '../../css/l/l5_s-xbxm.css';
import '../../css/v/vlwab4w3m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="q2oe92bfx"/><path class="ims1dfb-q"/><path class="r43ne_64v"/><path class="sxoyl-lct"/><path class="l5_s-xbxm"/><path class="vlwab4w3m"/></g>`,
		"fallback": "fmicon:finger-scan-bold",
	});
}

export default Component;
