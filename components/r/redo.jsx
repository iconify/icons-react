import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/c-0543p1z.css';
import '../../css/l/lxk9j_blw.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path transform="translate(-.664 -.664)scale(1.083)" class="c-0543p1z"/><path transform="translate(-.664 -.664)scale(1.083)" class="lxk9j_blw"/></g>`,
		"fallback": "kubai-duotone:redo",
	});
}

export default Component;
