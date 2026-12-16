import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/c/cyutu9jes.css';
import '../../css/j/j0wg9tb9m.css';
import '../../css/u/un2ty7buu.css';
import '../../css/x/x7gl9rb5w.css';
import '../../css/x/x87566b_q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="cyutu9jes wm-shadow"/><path class="j0wg9tb9m wm-shadow"/><path class="un2ty7buu"/><path class="x7gl9rb5w"/><path class="x87566b_q"/></g>`,
		"fallback": "withicons-brutal:folder-git",
	});
}

export default Component;
