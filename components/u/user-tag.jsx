import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/x65y9-vcm.css';
import '../../css/r/ryg22hxop.css';
import '../../css/y/yyov65bxa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="x65y9-vcm"/><path class="ryg22hxop"/><path class="yyov65bxa"/></g>`,
		"fallback": "fmicon:user-tag",
	});
}

export default Component;
