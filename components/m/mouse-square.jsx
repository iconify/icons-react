import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ep7guybvk.css';
import '../../css/h/hagf1_bsa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ep7guybvk"/><path class="hagf1_bsa"/></g>`,
		"fallback": "fmicon:mouse-square",
	});
}

export default Component;
