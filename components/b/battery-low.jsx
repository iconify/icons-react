import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/x/x_o_etb9o.css';
import '../../css/b/bfp35wbdt.css';
import '../../css/r/rdcw44gdm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="x_o_etb9o"/><path class="bfp35wbdt"/><path class="rdcw44gdm"/></g>`,
		"fallback": "biskit:battery-low",
	});
}

export default Component;
