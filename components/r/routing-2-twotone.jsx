import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/r/rokvv5bmu.css';
import '../../css/w/wc5gr69tj.css';
import '../../css/k/kbeqxrbhv.css';
import '../../css/i/it_edguwx.css';
import '../../css/o/ou_-ngvkq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="rokvv5bmu"/><path class="wc5gr69tj"/><path class="kbeqxrbhv"/><path class="it_edguwx"/><path class="ou_-ngvkq"/></g>`,
		"fallback": "fmicon:routing-2-twotone",
	});
}

export default Component;
