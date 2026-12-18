import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/h/hu6e09b4f.css';
import '../../css/w/w8t5kccfm.css';
import '../../css/z/zpr-w2b6k.css';
import '../../css/l/l3t1y8bgc.css';
import '../../css/x/xwk2-xv_l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="hu6e09b4f"/><path class="w8t5kccfm"/><path class="zpr-w2b6k"/><path class="l3t1y8bgc"/><path class="xwk2-xv_l"/></g>`,
		"fallback": "biskit:mushroom",
	});
}

export default Component;
