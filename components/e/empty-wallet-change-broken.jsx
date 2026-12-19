import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qjnjb8adw.css';
import '../../css/l/lblxk3kne.css';
import '../../css/v/vg9otabsr.css';
import '../../css/p/p0icuibvk.css';
import '../../css/p/psclaqtgy.css';
import '../../css/f/f27cyyeyq.css';
import '../../css/b/b51ndzbsr.css';
import '../../css/w/wyu5t6bms.css';
import '../../css/i/iauj7oj8d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qjnjb8adw"/><path class="lblxk3kne"/><path class="vg9otabsr"/><path class="p0icuibvk"/><path class="psclaqtgy"/><path class="f27cyyeyq"/><path class="b51ndzbsr"/><path class="wyu5t6bms"/><path class="iauj7oj8d"/></g>`,
		"fallback": "fmicon:empty-wallet-change-broken",
	});
}

export default Component;
