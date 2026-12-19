import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hpx484bhp.css';
import '../../css/l/lunjjxbqk.css';
import '../../css/k/kbv-m3nxh.css';
import '../../css/m/m5izxujgs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hpx484bhp"/><path class="lunjjxbqk"/><path class="kbv-m3nxh"/><path class="m5izxujgs"/></g>`,
		"fallback": "fmicon:xd-broken",
	});
}

export default Component;
