import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/w/w_jtswp7y.css';
import '../../css/h/hcwic-c3e.css';
import '../../css/k/kujoyrb6c.css';
import '../../css/g/gk4sp-eco.css';
import '../../css/e/e36t55bwg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="w_jtswp7y"/><path class="hcwic-c3e"/><path class="kujoyrb6c"/><path class="gk4sp-eco"/><path class="e36t55bwg"/></g>`,
		"fallback": "fmicon:printer-twotone",
	});
}

export default Component;
