import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/ngs227w1p.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/m/m0oy4e5vi.css';
import '../../css/m/mc25l2b-w.css';
import '../../css/e/e5sjn8azc.css';
import '../../css/d/di4b49b7l.css';
import '../../css/t/t16hgobas.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><clipPath id="SVGVObABfEO" clipPathUnits="userSpaceOnUse"><path class="ngs227w1p"/></clipPath><mask id="SVGEZe40d3S" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="m0oy4e5vi"/></mask></defs><g mask="url(#SVGEZe40d3S)" transform="translate(-.664 -.664)scale(1.083)"><path class="mc25l2b-w"/></g><g mask="url(#SVGEZe40d3S)" transform="translate(-.664 -.664)scale(1.083)"><path class="e5sjn8azc"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="di4b49b7l"/><g clip-path="url(#SVGVObABfEO)" transform="translate(-.664 -.664)scale(1.083)"><path class="t16hgobas"/></g></g>`,
		"fallback": "kubai-duotone:flashlight",
	});
}

export default Component;
