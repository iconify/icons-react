import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lblxk3kne.css';
import '../../css/v/vg9otabsr.css';
import '../../css/e/eu5ux_b6h.css';
import '../../css/x/xva1i2bwr.css';
import '../../css/p/pl_jqpbrl.css';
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
		"content": `<g class="hntgybcog"><path class="lblxk3kne"/><path class="vg9otabsr"/><path class="eu5ux_b6h"/><path class="xva1i2bwr"/><path class="pl_jqpbrl"/><path class="wyu5t6bms"/><path class="iauj7oj8d"/></g>`,
		"fallback": "fmicon:empty-wallet-tick-broken",
	});
}

export default Component;
