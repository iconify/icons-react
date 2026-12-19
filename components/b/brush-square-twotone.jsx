import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/hmt31wfuj.css';
import '../../css/m/mkrqunjdb.css';
import '../../css/c/c1b2zfm9j.css';
import '../../css/e/ejg89inbh.css';
import '../../css/l/l6t0_bqdh.css';
import '../../css/f/fng6irbns.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g clip-path="url(#SVG6WNJNcPe)" class="hmt31wfuj"><path class="mkrqunjdb"/><path class="c1b2zfm9j"/><path class="ejg89inbh"/><path class="l6t0_bqdh"/></g><defs><clipPath id="SVG6WNJNcPe"><rect class="fng6irbns"/></clipPath></defs></g>`,
		"fallback": "fmicon:brush-square-twotone",
	});
}

export default Component;
