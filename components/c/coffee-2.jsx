import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/q/qaestfbsf.css';
import '../../css/a/aypulcbqr.css';
import '../../css/p/pdpwjtbub.css';
import '../../css/l/lzfc7kbjq.css';
import '../../css/s/s-6346brl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="qaestfbsf"/><path class="aypulcbqr"/><path class="pdpwjtbub"/><path class="lzfc7kbjq"/><path class="s-6346brl"/></g>`,
		"fallback": "biskit:coffee-2",
	});
}

export default Component;
