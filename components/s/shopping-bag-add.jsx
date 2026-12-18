import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/w/wimc5g-5g.css';
import '../../css/s/szcq0abbq.css';
import '../../css/l/lrdd_4f8h.css';
import '../../css/x/xvymcybwt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="wimc5g-5g"/><path class="szcq0abbq"/><path class="lrdd_4f8h"/><path class="xvymcybwt"/></g>`,
		"fallback": "biskit:shopping-bag-add",
	});
}

export default Component;
