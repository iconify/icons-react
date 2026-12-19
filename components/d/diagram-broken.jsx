import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/m/matok5bfi.css';
import '../../css/y/yueyx58jl.css';
import '../../css/w/w7x437b1r.css';
import '../../css/i/ix7k-zhcr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="matok5bfi"/><path class="yueyx58jl"/><path class="w7x437b1r"/><path class="ix7k-zhcr"/></g>`,
		"fallback": "fmicon:diagram-broken",
	});
}

export default Component;
