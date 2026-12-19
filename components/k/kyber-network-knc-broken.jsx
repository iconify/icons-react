import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/n/nf2ljlb3x.css';
import '../../css/k/kk7ttkb0h.css';
import '../../css/c/c_lfo-b7x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="nf2ljlb3x"/><path class="kk7ttkb0h"/><path class="c_lfo-b7x"/></g>`,
		"fallback": "fmicon:kyber-network-knc-broken",
	});
}

export default Component;
