import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rwe3ccl1g.css';
import '../../css/l/lz7x-1b2u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rwe3ccl1g"/><path class="lz7x-1b2u"/></g>`,
		"fallback": "fmicon:shapes-broken",
	});
}

export default Component;
