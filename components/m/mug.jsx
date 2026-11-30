import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/v/vdks2sbpi.css';
import '../../css/h/h8lmth9yi.css';
import '../../css/h/hlbehv7gi.css';
import '../../css/w/wl5zsn-qt.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVG0C6Y2iYI" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="vdks2sbpi"/></mask><mask id="SVGvYcKQdvl" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="h8lmth9yi"/></mask></defs><g mask="url(#SVGvYcKQdvl)" transform="translate(-.664 -.664)scale(1.083)"><g mask="url(#SVG0C6Y2iYI)"><path class="hlbehv7gi"/></g></g><path transform="translate(-.664 -.664)scale(1.083)" class="wl5zsn-qt"/></g>`,
		"fallback": "kubai-duotone:mug",
	});
}

export default Component;
