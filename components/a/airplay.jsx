import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/b/bh5c3xtky.css';
import '../../css/b/b4u6tk2gq.css';
import '../../css/y/yg-6aobox.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGtUSfmbxc" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="bh5c3xtky"/></mask></defs><g mask="url(#SVGtUSfmbxc)"><path class="b4u6tk2gq"/></g><path class="yg-6aobox"/></g>`,
		"fallback": "kubai-duotone:airplay",
	});
}

export default Component;
