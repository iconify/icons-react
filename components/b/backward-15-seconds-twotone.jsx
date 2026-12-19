import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cfakk6bci.css';
import '../../css/c/c3lenpbvx.css';
import '../../css/t/tk4h36tad.css';
import '../../css/a/asw1qdexc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cfakk6bci"/><path class="c3lenpbvx"/><path class="tk4h36tad"/><path class="asw1qdexc"/></g>`,
		"fallback": "fmicon:backward-15-seconds-twotone",
	});
}

export default Component;
