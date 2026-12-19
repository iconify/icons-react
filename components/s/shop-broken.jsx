import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nwrmdlcop.css';
import '../../css/i/imw62d2tn.css';
import '../../css/f/fc_rchsyr.css';
import '../../css/t/tb16z0bcp.css';
import '../../css/q/ql9pq62_b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="nwrmdlcop"/><path class="imw62d2tn"/><path class="fc_rchsyr"/><path class="tb16z0bcp"/><path class="ql9pq62_b"/></g>`,
		"fallback": "fmicon:shop-broken",
	});
}

export default Component;
