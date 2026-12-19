import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yc4oefbxk.css';
import '../../css/p/pa2m4-noz.css';
import '../../css/g/gkenfsb2v.css';
import '../../css/q/qd_wuxbbd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="yc4oefbxk"/><path class="pa2m4-noz"/><path class="gkenfsb2v"/><path class="qd_wuxbbd"/></g>`,
		"fallback": "fmicon:airdrop-bold",
	});
}

export default Component;
