import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y9-fbbbxk.css';
import '../../css/f/f0jxnpbln.css';
import '../../css/u/uell6gbkb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="y9-fbbbxk"/><path class="f0jxnpbln"/><path class="uell6gbkb"/></g>`,
		"fallback": "fmicon:code-broken",
	});
}

export default Component;
