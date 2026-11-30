import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/oq74n_nqh.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/g/g8ooh9hqr.css';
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
		"content": `<g class="ft5dv1b6b"><defs><clipPath id="SVG4sEkIevg" clipPathUnits="userSpaceOnUse"><path class="oq74n_nqh"/></clipPath><mask id="SVG7eI00bOK" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="g8ooh9hqr"/></mask></defs><g mask="url(#SVG7eI00bOK)"><path class="h9qe0ib-l"/></g><g clip-path="url(#SVG4sEkIevg)"><path class="z-g90cbyp"/></g></g>`,
		"fallback": "kubai-duotone:chart-pie",
	});
}

export default Component;
