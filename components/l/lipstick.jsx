import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/u/u7c4a0bzs.css';
import '../../css/d/dsu3plbjv.css';
import '../../css/q/qujtjccmm.css';
import '../../css/a/aqbh94pcr.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGzs69MdzH" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="u7c4a0bzs"/></mask><mask id="SVGiT8cFd2b" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="dsu3plbjv"/></mask></defs><g mask="url(#SVGiT8cFd2b)"><g mask="url(#SVGzs69MdzH)"><path class="qujtjccmm"/></g></g><path class="aqbh94pcr"/></g>`,
		"fallback": "kubai-duotone:lipstick",
	});
}

export default Component;
