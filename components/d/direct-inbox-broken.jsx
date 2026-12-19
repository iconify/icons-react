import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l__5p_b8i.css';
import '../../css/j/j5535tb8b.css';
import '../../css/r/rj4adxb9v.css';
import '../../css/t/tc6gc4nma.css';
import '../../css/d/dlxyg76jk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="l__5p_b8i"/><path class="j5535tb8b"/><path class="rj4adxb9v"/><path class="tc6gc4nma"/><path class="dlxyg76jk"/></g>`,
		"fallback": "fmicon:direct-inbox-broken",
	});
}

export default Component;
