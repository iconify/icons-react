import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/s/sf6em1_ga.css';
import '../../css/a/ae7bngwuc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="sf6em1_ga"/><path class="ae7bngwuc"/></g>`,
		"fallback": "fmicon:framer-broken",
	});
}

export default Component;
