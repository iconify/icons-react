import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mjhx_yb_c.css';
import '../../css/k/k6h5o9pdd.css';
import '../../css/n/nfdwip0_n.css';
import '../../css/x/xo6wrubge.css';
import '../../css/j/jroy0v1rm.css';
import '../../css/y/ysvw52bkh.css';
import '../../css/l/l4cifb8jl.css';
import '../../css/p/pf1w7eyez.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mjhx_yb_c"/><path class="k6h5o9pdd"/><path class="nfdwip0_n"/><path class="xo6wrubge"/><path class="jroy0v1rm"/><path class="ysvw52bkh"/><path class="l4cifb8jl"/><path class="pf1w7eyez"/>`,
		"fallback": "gcp:alloydb",
	});
}

export default Component;
