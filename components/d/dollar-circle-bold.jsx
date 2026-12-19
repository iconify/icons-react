import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/y4bk6ebwq.css';
import '../../css/m/m80kmccgb.css';
import '../../css/r/rdyzrmbis.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="y4bk6ebwq"/><path class="m80kmccgb"/><path class="rdyzrmbis"/></g>`,
		"fallback": "fmicon:dollar-circle-bold",
	});
}

export default Component;
