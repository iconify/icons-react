import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/b/b2kjlhi9x.css';
import '../../css/d/dak7yzt6g.css';
import '../../css/h/h9qe0ib-l.css';
import '../../css/z/z-g90cbyp.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVG1KPVRd4p" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="b2kjlhi9x"/></mask><clipPath id="SVGhCvFscNn" clipPathUnits="userSpaceOnUse"><path class="dak7yzt6g"/></clipPath></defs><g mask="url(#SVG1KPVRd4p)"><path class="h9qe0ib-l"/></g><g clip-path="url(#SVGhCvFscNn)" mask="url(#SVG1KPVRd4p)"><path class="z-g90cbyp"/></g></g>`,
		"fallback": "kubai-duotone:lifebuoy",
	});
}

export default Component;
