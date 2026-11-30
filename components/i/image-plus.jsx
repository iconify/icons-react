import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/p/po22nfv4v.css';
import '../../css/h/hs7t0dbfb.css';
import '../../css/t/tynygwbhs.css';
import '../../css/j/jjelkmb8h.css';
import '../../css/e/ecyqa8bah.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGvEKNrcNB" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="po22nfv4v"/></mask><clipPath id="SVGBt0yvbMP" clipPathUnits="userSpaceOnUse"><path class="hs7t0dbfb"/></clipPath></defs><g mask="url(#SVGvEKNrcNB)"><path class="tynygwbhs"/></g><g clip-path="url(#SVGBt0yvbMP)" mask="url(#SVGvEKNrcNB)"><path class="jjelkmb8h"/></g><path class="ecyqa8bah"/></g>`,
		"fallback": "kubai-duotone:image-plus",
	});
}

export default Component;
