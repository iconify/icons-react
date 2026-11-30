import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/c/c5n05vyls.css';
import '../../css/t/tynygwbhs.css';
import '../../css/f/f4k10kb_o.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGYKBgFeub" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="c5n05vyls"/></mask></defs><g mask="url(#SVGYKBgFeub)"><path class="tynygwbhs"/></g><path class="f4k10kb_o"/></g>`,
		"fallback": "kubai-duotone:columns",
	});
}

export default Component;
