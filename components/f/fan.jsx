import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/h/hjxkswb2o.css';
import '../../css/x/x24hwfu4o.css';
import '../../css/w/wbcx76b0z.css';
import '../../css/c/c1pauh5-b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="hjxkswb2o wm-shadow"/><path class="wm-shadow x24hwfu4o"/><path class="wbcx76b0z"/><path class="c1pauh5-b"/></g>`,
		"fallback": "withicons-brutal:fan",
	});
}

export default Component;
