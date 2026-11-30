import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/i/ik0nq4e2k.css';
import '../../css/q/qo3n2tghd.css';
import '../../css/j/jz6dujb3e.css';
import '../../css/y/yl2fd5bse.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVG200VKaYB" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="ik0nq4e2k"/></mask></defs><g mask="url(#SVG200VKaYB)" transform="translate(-.664 -.664)scale(1.083)"><path class="qo3n2tghd"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="jz6dujb3e"/><path transform="translate(-.664 -.664)scale(1.083)" class="yl2fd5bse"/></g>`,
		"fallback": "kubai-duotone:archive",
	});
}

export default Component;
