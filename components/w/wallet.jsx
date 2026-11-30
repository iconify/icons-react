import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/f/fj3f1ccgf.css';
import '../../css/t/tynygwbhs.css';
import '../../css/t/ty9x0eb4k.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGx4M4kevH" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="fj3f1ccgf"/></mask></defs><path class="tynygwbhs"/><g mask="url(#SVGx4M4kevH)"><path class="ty9x0eb4k"/></g></g>`,
		"fallback": "kubai-duotone:wallet",
	});
}

export default Component;
