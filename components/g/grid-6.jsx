import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qkllh3m2d.css';
import '../../css/y/y9nkhoutd.css';
import '../../css/i/iz3pi5sah.css';
import '../../css/b/b9gr-i1gv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qkllh3m2d"/><path class="y9nkhoutd"/><path class="iz3pi5sah"/><path class="b9gr-i1gv"/></g>`,
		"fallback": "fmicon:grid-6",
	});
}

export default Component;
