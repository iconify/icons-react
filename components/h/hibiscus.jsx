import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z7yp-acim.css';
import '../../css/z/zd7yg2u9t.css';
import '../../css/n/nsgtrg_bm.css';
import '../../css/y/y05m21_-c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="z7yp-acim"/><circle class="zd7yg2u9t"/><path class="nsgtrg_bm"/><circle class="y05m21_-c"/></g>`,
		"fallback": "nodo:hibiscus",
	});
}

export default Component;
