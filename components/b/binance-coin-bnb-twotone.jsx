import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l3xtuk_0z.css';
import '../../css/y/yi0efibua.css';
import '../../css/q/qxdvywbwu.css';
import '../../css/j/jpu803q2w.css';
import '../../css/h/hrmj34ras.css';
import '../../css/x/x80b_6h4w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="l3xtuk_0z"><path class="yi0efibua"/><path class="qxdvywbwu"/><path class="jpu803q2w"/><path class="hrmj34ras"/><path class="x80b_6h4w"/></g>`,
		"fallback": "fmicon:binance-coin-bnb-twotone",
	});
}

export default Component;
