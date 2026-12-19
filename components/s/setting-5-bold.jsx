import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/deqheyb2n.css';
import '../../css/s/sp1bhrs3k.css';
import '../../css/h/hw-z1qbbb.css';
import '../../css/f/flonc0b9e.css';
import '../../css/x/xmcu7zbdj.css';
import '../../css/z/zrxcc59sn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="deqheyb2n"/><path class="sp1bhrs3k"/><path class="hw-z1qbbb"/><path class="flonc0b9e"/><path class="xmcu7zbdj"/><path class="zrxcc59sn"/></g>`,
		"fallback": "fmicon:setting-5-bold",
	});
}

export default Component;
