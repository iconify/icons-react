import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/g5w9pf8li.css';
import '../../css/m/mbz44zb2i.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="g5w9pf8li"/><path class="mbz44zb2i"/><path class="ey-iqibqg"/></g>`,
		"fallback": "fmicon:link-circle",
	});
}

export default Component;
