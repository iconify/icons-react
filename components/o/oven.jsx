import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/g/gb09mwu8l.css';
import '../../css/z/zy32v-e3p.css';
import '../../css/s/socehpbox.css';
import '../../css/x/xbbf9ab5n.css';
import '../../css/o/oy2vvob2f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="gb09mwu8l wm-shadow"/><path class="wm-shadow zy32v-e3p"/><path class="socehpbox"/><path class="xbbf9ab5n"/><path class="oy2vvob2f wm-s"/></g>`,
		"fallback": "withicons-brutal:oven",
	});
}

export default Component;
