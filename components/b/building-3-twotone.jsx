import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/y/yw2wdncae.css';
import '../../css/c/ctt9tql7y.css';
import '../../css/q/qhjspywkb.css';
import '../../css/r/rwtcfqr7i.css';
import '../../css/u/u-wnkkegs.css';
import '../../css/s/soa8wbcgq.css';
import '../../css/n/n65f3j4tb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="yw2wdncae"/><path class="ctt9tql7y"/><path class="qhjspywkb"/><path class="rwtcfqr7i"/><path class="u-wnkkegs"/><path class="soa8wbcgq"/><path class="n65f3j4tb"/></g>`,
		"fallback": "fmicon:building-3-twotone",
	});
}

export default Component;
