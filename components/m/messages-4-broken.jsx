import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dy00uewwo.css';
import '../../css/c/ce4bk-czf.css';
import '../../css/i/i2tevbbee.css';
import '../../css/d/dl4fvezgy.css';
import '../../css/y/y89skv-el.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dy00uewwo"/><path class="ce4bk-czf"/><path class="i2tevbbee"/><path class="dl4fvezgy"/><path class="y89skv-el"/></g>`,
		"fallback": "fmicon:messages-4-broken",
	});
}

export default Component;
