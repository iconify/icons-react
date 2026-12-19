import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/x1n60lb7i.css';
import '../../css/g/gvpp02nup.css';
import '../../css/d/d-r9l4d2j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="x1n60lb7i"/><path class="gvpp02nup"/><path class="d-r9l4d2j"/></g>`,
		"fallback": "fmicon:vibe-vibe-broken",
	});
}

export default Component;
