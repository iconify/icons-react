import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qkllh3m2d.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/d/doqdhybuc.css';
import '../../css/d/dyydnacfd.css';
import '../../css/h/hrg-21b_t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qkllh3m2d"/><g class="n52mgrb1s"><path class="doqdhybuc"/><path class="dyydnacfd"/></g><path class="hrg-21b_t"/></g>`,
		"fallback": "fmicon:receive-square-2-twotone",
	});
}

export default Component;
