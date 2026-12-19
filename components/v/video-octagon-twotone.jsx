import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fxgt72b1w.css';
import '../../css/w/wyf8r0b_o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fxgt72b1w"/><path class="wyf8r0b_o"/></g>`,
		"fallback": "fmicon:video-octagon-twotone",
	});
}

export default Component;
