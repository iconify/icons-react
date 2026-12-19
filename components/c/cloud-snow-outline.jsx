import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/px2glkdsn.css';
import '../../css/i/imp48cc9u.css';
import '../../css/o/oj2taompu.css';
import '../../css/h/hqc6i_ben.css';
import '../../css/h/h2y83_b3b.css';
import '../../css/z/z1zwp0bos.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="px2glkdsn"/><path class="imp48cc9u"/><path class="oj2taompu"/><path class="hqc6i_ben"/><path class="h2y83_b3b"/><path class="z1zwp0bos"/></g>`,
		"fallback": "fmicon:cloud-snow-outline",
	});
}

export default Component;
