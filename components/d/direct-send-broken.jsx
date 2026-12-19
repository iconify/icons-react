import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wzx_pgbcl.css';
import '../../css/f/f3ht2mbis.css';
import '../../css/r/rj4adxb9v.css';
import '../../css/r/rkf_o3u4b.css';
import '../../css/k/k608ebclv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wzx_pgbcl"/><path class="f3ht2mbis"/><path class="rj4adxb9v"/><path class="rkf_o3u4b"/><path class="k608ebclv"/></g>`,
		"fallback": "fmicon:direct-send-broken",
	});
}

export default Component;
