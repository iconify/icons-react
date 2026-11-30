import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/s/s629wpied.css';
import '../../css/o/omzk8m3lw.css';
import '../../css/p/pv-pc1b5h.css';
import '../../css/r/r1gwekbqm.css';
import '../../css/m/mshb946ij.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVG3nzaUbBI" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="s629wpied"/></mask></defs><g mask="url(#SVG3nzaUbBI)" transform="translate(-.664 -.664)scale(1.083)"><path class="omzk8m3lw"/></g><g mask="url(#SVG3nzaUbBI)" transform="translate(-.664 -.664)scale(1.083)"><path class="pv-pc1b5h"/></g><g mask="url(#SVG3nzaUbBI)" transform="translate(-.664 -.664)scale(1.083)"><path class="r1gwekbqm"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="mshb946ij"/></g>`,
		"fallback": "kubai-duotone:calendar-range",
	});
}

export default Component;
