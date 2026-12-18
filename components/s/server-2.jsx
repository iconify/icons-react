import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h01tyzbfu.css';
import '../../css/n/nh79u8x0d.css';
import '../../css/n/nta_5lb1w.css';
import '../../css/t/t9lilsfzl.css';
import '../../css/l/lfu6_6btz.css';
import '../../css/f/f0pjd8bjs.css';
import '../../css/u/uq093mbgu.css';
import '../../css/l/l0gp7_bbg.css';
import '../../css/a/a8155tb9r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="h01tyzbfu"><path class="nh79u8x0d"/><path class="nta_5lb1w"/><path class="t9lilsfzl"/><path class="lfu6_6btz"/><path class="f0pjd8bjs"/><path class="uq093mbgu"/><path class="l0gp7_bbg"/><path class="a8155tb9r"/></g>`,
		"fallback": "biskit:server-2",
	});
}

export default Component;
