import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/f/fp2snc7nk.css';
import '../../css/c/c-xpxx_kp.css';
import '../../css/o/oq4hw-bwn.css';
import '../../css/a/a7qsl-b2q.css';
import '../../css/q/qkllh3m2d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><g class="n52mgrb1s"><path class="fp2snc7nk"/><path class="c-xpxx_kp"/><path class="oq4hw-bwn"/><path class="a7qsl-b2q"/></g><path class="qkllh3m2d"/></g>`,
		"fallback": "fmicon:arrow-square-twotone",
	});
}

export default Component;
