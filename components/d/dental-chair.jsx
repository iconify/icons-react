import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/l/l5j9-ib-z.css';
import '../../css/f/fbd0hob2c.css';
import '../../css/n/npiv--dcf.css';
import '../../css/v/vjc0jibin.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="l5j9-ib-z"/><path class="fbd0hob2c wm-k"/><path class="npiv--dcf wm-a"/><path class="vjc0jibin wm-deco"/></g>`,
		"fallback": "withicons-kawaii:dental-chair",
	});
}

export default Component;
