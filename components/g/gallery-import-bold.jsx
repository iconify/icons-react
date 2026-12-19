import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jw111wezf.css';
import '../../css/b/beene2b4z.css';
import '../../css/j/jhh2bzxrz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="jw111wezf"/><path class="beene2b4z"/><path class="jhh2bzxrz"/></g>`,
		"fallback": "fmicon:gallery-import-bold",
	});
}

export default Component;
