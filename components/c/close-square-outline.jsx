import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/v53k9cbhz.css';
import '../../css/j/jq58uvbtg.css';
import '../../css/e/ew6244cld.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="v53k9cbhz"/><path class="jq58uvbtg"/><path class="ew6244cld"/></g>`,
		"fallback": "fmicon:close-square-outline",
	});
}

export default Component;
