import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/c/cg-ig1c3u.css';
import '../../css/t/t_gt1iywv.css';
import '../../css/m/mqdl11bhv.css';
import '../../css/x/xrqso3fti.css';
import '../../css/h/hdfhqgbnw.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGvU9XJNeV" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="cg-ig1c3u"/></mask><mask id="SVG91esHedH" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="t_gt1iywv"/></mask></defs><g mask="url(#SVG91esHedH)" transform="translate(-.664 -.664)scale(1.083)"><g mask="url(#SVGvU9XJNeV)"><path class="mqdl11bhv"/></g></g><g mask="url(#SVG91esHedH)" transform="translate(-.664 -.664)scale(1.083)"><path class="xrqso3fti"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="hdfhqgbnw"/></g>`,
		"fallback": "kubai-duotone:printer",
	});
}

export default Component;
