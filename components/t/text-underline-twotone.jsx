import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cvd1h3bmx.css';
import '../../css/n/n7lqjhl3e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cvd1h3bmx"/><path class="n7lqjhl3e"/></g>`,
		"fallback": "fmicon:text-underline-twotone",
	});
}

export default Component;
