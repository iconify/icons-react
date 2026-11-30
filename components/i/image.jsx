import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/hs7t0dbfb.css';
import '../../css/t/tynygwbhs.css';
import '../../css/j/jjelkmb8h.css';
import '../../css/s/smx8hse4e.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><clipPath id="SVGBt0yvbMP" clipPathUnits="userSpaceOnUse"><path class="hs7t0dbfb"/></clipPath></defs><path class="tynygwbhs"/><g clip-path="url(#SVGBt0yvbMP)"><path class="jjelkmb8h"/></g><path class="smx8hse4e"/></g>`,
		"fallback": "kubai-duotone:image",
	});
}

export default Component;
