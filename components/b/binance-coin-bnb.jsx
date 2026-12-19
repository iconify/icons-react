import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l3xtuk_0z.css';
import '../../css/y/yi0efibua.css';
import '../../css/q/qxdvywbwu.css';
import '../../css/g/g-gj-gd3j.css';
import '../../css/w/wrxc8obkn.css';
import '../../css/l/le04-i3_o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="l3xtuk_0z"><path class="yi0efibua"/><path class="qxdvywbwu"/><path class="g-gj-gd3j"/><path class="wrxc8obkn"/><path class="le04-i3_o"/></g>`,
		"fallback": "fmicon:binance-coin-bnb",
	});
}

export default Component;
