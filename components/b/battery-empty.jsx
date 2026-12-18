import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/x/x_o_etb9o.css';
import '../../css/b/bfp35wbdt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="x_o_etb9o"/><path class="bfp35wbdt"/></g>`,
		"fallback": "biskit:battery-empty",
	});
}

export default Component;
