import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/eo1caabyd.css';
import '../../css/s/sjtkm0bla.css';
import '../../css/v/vcxdrjsgc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="eo1caabyd"/><path class="sjtkm0bla"/><path class="vcxdrjsgc"/></g>`,
		"fallback": "fmicon:user-tag-outline",
	});
}

export default Component;
