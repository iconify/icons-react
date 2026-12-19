import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/u/uu81dhbja.css';
import '../../css/g/gc8vv6zwq.css';
import '../../css/k/kcsqmbixy.css';
import '../../css/e/e3u4wuvky.css';
import '../../css/f/f8_uontbz.css';
import '../../css/k/kg_no3bzw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="uu81dhbja"/><path class="gc8vv6zwq"/><path class="kcsqmbixy"/><path class="e3u4wuvky"/><path class="f8_uontbz"/><path class="kg_no3bzw"/></g>`,
		"fallback": "fmicon:candle-2-twotone",
	});
}

export default Component;
