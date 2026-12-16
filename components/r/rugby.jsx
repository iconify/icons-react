import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/g/g9ndzmmnp.css';
import '../../css/u/u499ubbud.css';
import '../../css/l/lcpw-ebox.css';
import '../../css/f/f593lfbvh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="g9ndzmmnp wm-shadow"/><path class="u499ubbud wm-shadow"/><path class="lcpw-ebox"/><path class="f593lfbvh"/></g>`,
		"fallback": "withicons-brutal:rugby",
	});
}

export default Component;
