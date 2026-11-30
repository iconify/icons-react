import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/p/pzdw350bd.css';
import '../../css/h/h9qe0ib-l.css';
import '../../css/o/ojta_y7db.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGSvRXwrUv" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="pzdw350bd"/></mask></defs><g mask="url(#SVGSvRXwrUv)"><path class="h9qe0ib-l"/></g><path class="ojta_y7db"/></g>`,
		"fallback": "kubai-duotone:cookie",
	});
}

export default Component;
