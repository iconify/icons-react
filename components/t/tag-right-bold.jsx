import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/ut7vw4bme.css';
import '../../css/c/coj05s6el.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ut7vw4bme"/><path class="coj05s6el"/></g>`,
		"fallback": "fmicon:tag-right-bold",
	});
}

export default Component;
