import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y9-fbbbxk.css';
import '../../css/u/uell6gbkb.css';
import '../../css/q/qkllh3m2d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="y9-fbbbxk"/><path class="uell6gbkb"/><path class="qkllh3m2d"/></g>`,
		"fallback": "fmicon:code",
	});
}

export default Component;
