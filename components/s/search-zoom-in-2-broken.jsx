import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vgw7i4e_t.css';
import '../../css/y/y5u_trhqa.css';
import '../../css/b/b8t7otk6l.css';
import '../../css/g/gj5j6cbpo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vgw7i4e_t"/><path class="y5u_trhqa"/><path class="b8t7otk6l"/><path class="gj5j6cbpo"/></g>`,
		"fallback": "fmicon:search-zoom-in-2-broken",
	});
}

export default Component;
