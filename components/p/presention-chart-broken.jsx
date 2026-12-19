import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/c/c6oql6btu.css';
import '../../css/p/pvep1hbek.css';
import '../../css/u/ua0d4r_tt.css';
import '../../css/r/r20nueb0b.css';
import '../../css/v/vyiz32qwl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="c6oql6btu"/><path class="pvep1hbek"/><path class="ua0d4r_tt"/><path class="r20nueb0b"/><path class="vyiz32qwl"/></g>`,
		"fallback": "fmicon:presention-chart-broken",
	});
}

export default Component;
