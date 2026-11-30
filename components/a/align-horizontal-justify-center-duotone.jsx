import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/ot6gqgbbl.css';
import '../../css/s/sdotkz0ar.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ot6gqgbbl secondary"/><path class="primary sdotkz0ar"/></g>`,
		"fallback": "iconaut:align-horizontal-justify-center-duotone",
	});
}

export default Component;
