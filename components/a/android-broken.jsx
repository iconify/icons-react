import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/o/od49rebiw.css';
import '../../css/p/povu-5nyb.css';
import '../../css/l/lzx-6_l6b.css';
import '../../css/d/d3hk6wbkf.css';
import '../../css/i/i4roxcbff.css';
import '../../css/x/x0x8nsi_e.css';
import '../../css/z/zxgp6nvtv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="od49rebiw"/><path class="povu-5nyb"/><path class="lzx-6_l6b"/><path class="d3hk6wbkf"/><path class="i4roxcbff"/><path class="x0x8nsi_e"/><path class="zxgp6nvtv"/></g>`,
		"fallback": "fmicon:android-broken",
	});
}

export default Component;
