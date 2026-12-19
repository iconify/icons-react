import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xljs4onno.css';
import '../../css/x/xyeb1pbmj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="xljs4onno"/><path class="xyeb1pbmj"/></g>`,
		"fallback": "fmicon:chrome-bulk",
	});
}

export default Component;
