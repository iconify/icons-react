import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/j/j4126n87t.css';
import '../../css/l/l7kq8d5sx.css';
import '../../css/p/pc67zmigb.css';
import '../../css/w/w0gm11_fk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="j4126n87t"/><path class="l7kq8d5sx"/><path class="pc67zmigb"/><path class="w0gm11_fk"/></g>`,
		"fallback": "fmicon:siacoin-sc-broken",
	});
}

export default Component;
