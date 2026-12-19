import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bt67h6bxf.css';
import '../../css/s/swu8bx9ch.css';
import '../../css/q/qw6bvnbfc.css';
import '../../css/r/r7yeg6bug.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bt67h6bxf"/><path class="swu8bx9ch"/><path class="qw6bvnbfc"/><path class="r7yeg6bug"/></g>`,
		"fallback": "fmicon:home-wifi",
	});
}

export default Component;
