import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/q/qgsvjdb_b.css';
import '../../css/b/bsv46ve4w.css';
import '../../css/c/cqs98l-bo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="qgsvjdb_b"/><path class="bsv46ve4w"/><path class="cqs98l-bo"/></g>`,
		"fallback": "fmicon:line-arrow-right-broken",
	});
}

export default Component;
