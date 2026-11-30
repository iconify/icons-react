import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/z/z7rqudb0m.css';
import '../../css/h/hs7t0dbfb.css';
import '../../css/t/tynygwbhs.css';
import '../../css/j/jjelkmb8h.css';
import '../../css/l/l2volcs0i.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGMBr0Fciv" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="z7rqudb0m"/></mask><clipPath id="SVGBt0yvbMP" clipPathUnits="userSpaceOnUse"><path class="hs7t0dbfb"/></clipPath></defs><g mask="url(#SVGMBr0Fciv)"><path class="tynygwbhs"/></g><g clip-path="url(#SVGBt0yvbMP)" mask="url(#SVGMBr0Fciv)"><path class="jjelkmb8h"/></g><path class="l2volcs0i"/></g>`,
		"fallback": "kubai-duotone:image-sparkle",
	});
}

export default Component;
