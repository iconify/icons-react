import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/b/bfqbrum8b.css';
import '../../css/g/gah7yd2ig.css';
import '../../css/b/bbvy17bhv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="bfqbrum8b"/><path class="gah7yd2ig"/><path class="bbvy17bhv"/></g>`,
		"fallback": "fmicon:flag-broken",
	});
}

export default Component;
