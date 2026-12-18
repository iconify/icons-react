import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/v/v9o_n3b4x.css';
import '../../css/x/xt_xm9b0z.css';
import '../../css/k/kfsk548kw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="v9o_n3b4x"/><path class="xt_xm9b0z"/><path class="kfsk548kw"/></g>`,
		"fallback": "biskit:pin-circle",
	});
}

export default Component;
