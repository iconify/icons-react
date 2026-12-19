import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/d/dc-34ybba.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/k/kqh7oncbm.css';
import '../../css/j/jo72pachk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="dc-34ybba"/><g class="n52mgrb1s"><path class="kqh7oncbm"/><path class="jo72pachk"/></g></g>`,
		"fallback": "fmicon:html-3-twotone",
	});
}

export default Component;
