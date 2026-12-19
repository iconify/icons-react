import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/e/ey-iqibqg.css';
import '../../css/e/ek-xpbe1w.css';
import '../../css/e/ezga9pbcc.css';
import '../../css/i/if7nvsbde.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="ey-iqibqg"/><path class="ek-xpbe1w"/><path class="ezga9pbcc"/><path class="if7nvsbde"/></g>`,
		"fallback": "fmicon:spotify-twotone",
	});
}

export default Component;
