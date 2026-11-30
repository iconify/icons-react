import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/u/u_i3aqp6n.css';
import '../../css/t/tynygwbhs.css';
import '../../css/e/e_4mgsd5r.css';
import '../../css/s/s1bwnzbea.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGt8QMkbFc" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="u_i3aqp6n"/></mask></defs><g mask="url(#SVGt8QMkbFc)"><path class="tynygwbhs"/></g><path class="e_4mgsd5r"/><path class="s1bwnzbea"/></g>`,
		"fallback": "kubai-duotone:panel-left-close",
	});
}

export default Component;
