import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l3xtuk_0z.css';
import '../../css/j/jaoxwzbot.css';
import '../../css/q/qxdvywbwu.css';
import '../../css/n/nsl3ijeil.css';
import '../../css/f/fdcbujuod.css';
import '../../css/u/uef8sbk3d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="l3xtuk_0z"><path class="jaoxwzbot"/><path class="qxdvywbwu"/><path class="nsl3ijeil"/><path class="fdcbujuod"/><path class="uef8sbk3d"/></g>`,
		"fallback": "fmicon:binance-coin-bnb-broken",
	});
}

export default Component;
