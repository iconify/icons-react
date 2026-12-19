import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hrgjjjcsx.css';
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
		"content": `<g class="hntgybcog"><path class="hrgjjjcsx"/><path class="b8t7otk6l"/><path class="gj5j6cbpo"/></g>`,
		"fallback": "fmicon:search-zoom-out-2-broken",
	});
}

export default Component;
