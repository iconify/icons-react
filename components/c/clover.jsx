import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/y/yhv9b63km.css';
import '../../css/m/m6mtr57ba.css';
import '../../css/h/hbxhwkasd.css';
import '../../css/m/mt95hbcla.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGMAzGXclj" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="yhv9b63km"/></mask><mask id="SVGWOrAQhcQ" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="m6mtr57ba"/></mask></defs><g mask="url(#SVGWOrAQhcQ)"><g mask="url(#SVGMAzGXclj)"><path class="hbxhwkasd"/></g></g><path class="mt95hbcla"/></g>`,
		"fallback": "kubai-duotone:clover",
	});
}

export default Component;
