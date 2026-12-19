import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/a/a10x-8b9o.css';
import '../../css/w/wc-mkpb2s.css';
import '../../css/s/s1lhljb_q.css';
import '../../css/u/ul_dde0hp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="a10x-8b9o"/><path class="wc-mkpb2s"/><path class="s1lhljb_q"/><path class="ul_dde0hp"/></g>`,
		"fallback": "fmicon:cloud-sunny-broken",
	});
}

export default Component;
