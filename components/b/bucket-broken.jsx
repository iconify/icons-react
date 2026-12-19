import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u7itq_bug.css';
import '../../css/x/xf--rr5kp.css';
import '../../css/a/a550nybrh.css';
import '../../css/x/x-y-_6b9g.css';
import '../../css/w/whwepfb8s.css';
import '../../css/z/z6185d4_r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u7itq_bug"/><path class="xf--rr5kp"/><path class="a550nybrh"/><path class="x-y-_6b9g"/><path class="whwepfb8s"/><path class="z6185d4_r"/></g>`,
		"fallback": "fmicon:bucket-broken",
	});
}

export default Component;
