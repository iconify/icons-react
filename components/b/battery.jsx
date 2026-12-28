import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/k39ifrbyi.css';
import '../../css/q/qw2pcz2py.css';
import '../../css/x/xbyr82gdz.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><clipPath id="SVGto5avdhP" clipPathUnits="userSpaceOnUse"><path class="k39ifrbyi"/></clipPath></defs><path class="qw2pcz2py"/><g clip-path="url(#SVGto5avdhP)"><path class="xbyr82gdz"/></g></g>`,
		"fallback": "kubai-duotone:battery",
	});
}

export default Component;
