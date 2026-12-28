import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/b/b_b95pfmw.css';
import '../../css/q/qll3q_bwp.css';
import '../../css/y/y07i0vb-r.css';
import '../../css/q/qe9z1rbfp.css';
import '../../css/z/zsj8a3a0c.css';
import '../../css/i/ixv-8j19w.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVG5SWPzerQ" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="b_b95pfmw"/></mask><mask id="SVGy0L4bbDC" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="qll3q_bwp"/></mask></defs><g mask="url(#SVGy0L4bbDC)"><g mask="url(#SVG5SWPzerQ)"><path class="y07i0vb-r"/></g></g><g mask="url(#SVGy0L4bbDC)"><path class="qe9z1rbfp"/></g><path class="zsj8a3a0c"/><path class="ixv-8j19w"/></g>`,
		"fallback": "kubai-duotone:sort",
	});
}

export default Component;
