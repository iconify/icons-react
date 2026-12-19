import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m2q4uo4lc.css';
import '../../css/y/ycycu14lz.css';
import '../../css/x/xxme0bc9p.css';
import '../../css/x/xqdf08b9n.css';
import '../../css/w/wqtlk5b9y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="m2q4uo4lc"/><path class="ycycu14lz"/><path class="xxme0bc9p"/><path class="xqdf08b9n"/><path class="wqtlk5b9y"/></g>`,
		"fallback": "fmicon:hierarchy-broken",
	});
}

export default Component;
