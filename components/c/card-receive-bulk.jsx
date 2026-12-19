import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jw111wezf.css';
import '../../css/h/h6cat9sod.css';
import '../../css/d/dkjkxe2as.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="jw111wezf"/><path class="h6cat9sod"/><path class="dkjkxe2as"/></g>`,
		"fallback": "fmicon:card-receive-bulk",
	});
}

export default Component;
