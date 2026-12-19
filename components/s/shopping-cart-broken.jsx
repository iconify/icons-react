import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/r/rtpyfwbmb.css';
import '../../css/i/i_krvie8a.css';
import '../../css/k/kk07vh5bq.css';
import '../../css/n/nsubhubmv.css';
import '../../css/g/g8ul4vbfe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="rtpyfwbmb"/><path class="i_krvie8a"/><path class="kk07vh5bq"/><path class="nsubhubmv"/><path class="g8ul4vbfe"/></g>`,
		"fallback": "fmicon:shopping-cart-broken",
	});
}

export default Component;
