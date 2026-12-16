import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fs9i2492o.css';
import '../../css/w/wvvxw7bsq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="fs9i2492o secondary"/><path class="primary wvvxw7bsq"/></g>`,
		"fallback": "iconaut:code-playhead-duotone",
	});
}

export default Component;
