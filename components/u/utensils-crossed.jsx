import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/r/r057qrbei.css';
import '../../css/y/ybw72_y1v.css';
import '../../css/f/f9_2wdhyb.css';
import '../../css/a/a8rmo9cgv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="r057qrbei wm-shadow"/><path class="wm-shadow ybw72_y1v"/><path class="f9_2wdhyb"/><path class="a8rmo9cgv"/></g>`,
		"fallback": "withicons-brutal:utensils-crossed",
	});
}

export default Component;
