import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/i-ovag4fh.css';
import '../../css/u/ubgnv6zjs.css';
import '../../css/c/cc-ix0k9t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="i-ovag4fh"/><path class="ubgnv6zjs"/><path class="i-ovag4fh"/><path class="cc-ix0k9t"/></g>`,
		"fallback": "kineticons:clover-duotone",
	});
}

export default Component;
