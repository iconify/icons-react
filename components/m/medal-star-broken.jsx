import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pg-5slb_b.css';
import '../../css/d/dxgsu15_a.css';
import '../../css/e/exzgzbbka.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pg-5slb_b"/><path class="dxgsu15_a"/><path class="exzgzbbka"/></g>`,
		"fallback": "fmicon:medal-star-broken",
	});
}

export default Component;
