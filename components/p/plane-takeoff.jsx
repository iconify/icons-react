import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/y/yb6d_ybnf.css';
import '../../css/x/xvmbadcnu.css';
import '../../css/p/pmdgsqb7h.css';
import '../../css/t/tutsp2n7d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="wm-shadow yb6d_ybnf"/><path class="wm-shadow xvmbadcnu"/><path class="pmdgsqb7h"/><path class="tutsp2n7d"/></g>`,
		"fallback": "withicons-brutal:plane-takeoff",
	});
}

export default Component;
