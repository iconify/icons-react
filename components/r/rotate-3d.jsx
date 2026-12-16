import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/g/gm5jg3b9k.css';
import '../../css/d/d8b7sfnun.css';
import '../../css/l/lj16r0b7x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="gm5jg3b9k wm-shadow"/><path class="d8b7sfnun wm-shadow"/><path class="lj16r0b7x"/></g>`,
		"fallback": "withicons-brutal:rotate-3d",
	});
}

export default Component;
