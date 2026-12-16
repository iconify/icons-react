import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/b/bsyv5nuje.css';
import '../../css/u/u_y2ysblp.css';
import '../../css/i/iwiaxmbhr.css';
import '../../css/j/jl_rnwb5m.css';
import '../../css/o/o6j05xjgv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="bsyv5nuje wm-shadow"/><path class="u_y2ysblp wm-shadow"/><path class="iwiaxmbhr"/><path class="jl_rnwb5m"/><path class="o6j05xjgv wm-s"/></g>`,
		"fallback": "withicons-brutal:avatar-alien",
	});
}

export default Component;
