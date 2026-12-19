import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/v/vblsx40wk.css';
import '../../css/y/y8wwox74t.css';
import '../../css/w/w0gm11_fk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="vblsx40wk"/><path class="y8wwox74t"/><path class="w0gm11_fk"/></g>`,
		"fallback": "fmicon:siacoin-sc",
	});
}

export default Component;
