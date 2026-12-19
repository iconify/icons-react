import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/hmt31wfuj.css';
import '../../css/i/iy0cyac9x.css';
import '../../css/s/s8rruvbym.css';
import '../../css/g/g_grdw74g.css';
import '../../css/f/fng6irbns.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g clip-path="url(#SVG6WNJNcPe)" class="hmt31wfuj"><path class="iy0cyac9x"/><path class="s8rruvbym"/><path class="g_grdw74g"/></g><defs><clipPath id="SVG6WNJNcPe"><rect class="fng6irbns"/></clipPath></defs></g>`,
		"fallback": "fmicon:path-2-twotone",
	});
}

export default Component;
