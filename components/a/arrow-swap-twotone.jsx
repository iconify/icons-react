import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/x/x49616e_a.css';
import '../../css/d/d56_z8o7w.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/d/d8vkvfvxh.css';
import '../../css/a/arc26sp0g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="x49616e_a"/><path class="d56_z8o7w"/><g class="n52mgrb1s"><path class="d8vkvfvxh"/><path class="arc26sp0g"/></g></g>`,
		"fallback": "fmicon:arrow-swap-twotone",
	});
}

export default Component;
