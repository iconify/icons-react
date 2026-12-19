import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/iy0cyac9x.css';
import '../../css/x/xlm__27-b.css';
import '../../css/p/pb09u_b5h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="iy0cyac9x"/><path class="xlm__27-b"/><path class="pb09u_b5h"/></g>`,
		"fallback": "fmicon:path-2-broken",
	});
}

export default Component;
