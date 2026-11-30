import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/w/w9e7s_bfl.css';
import '../../css/y/yg07gjlod.css';
import '../../css/g/g523resgo.css';
import '../../css/i/ig-2ydmdm.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGSHLZMdjQ" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="w9e7s_bfl"/></mask></defs><g mask="url(#SVGSHLZMdjQ)" transform="translate(-.664 -.664)scale(1.083)"><path class="yg07gjlod"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="g523resgo"/><path transform="translate(-.664 -.664)scale(1.083)" class="ig-2ydmdm"/></g>`,
		"fallback": "kubai-duotone:chart-column-increasing",
	});
}

export default Component;
