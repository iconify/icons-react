import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/o-ubi_rkq.css';
import '../../css/s/shvec_xgt.css';
import '../../css/p/peiq2hfxm.css';
import '../../css/q/qe0ge2atx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="o-ubi_rkq"/><circle class="shvec_xgt"/><circle class="peiq2hfxm"/><path class="qe0ge2atx"/></g>`,
		"fallback": "nodo:cooling-fan",
	});
}

export default Component;
