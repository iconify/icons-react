import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/r/r26hzjlsb.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/g/g_lcgdb-a.css';
import '../../css/x/xyscusb4g.css';
import '../../css/t/ty-94vbny.css';
import '../../css/b/bthmbv1_g.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><clipPath id="SVGLDDy1zaf" clipPathUnits="userSpaceOnUse"><path class="r26hzjlsb"/></clipPath><mask id="SVG0Z3uIdQe" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="g_lcgdb-a"/></mask></defs><g mask="url(#SVG0Z3uIdQe)" transform="translate(-.664 -.664)scale(1.083)"><path class="xyscusb4g"/></g><g mask="url(#SVG0Z3uIdQe)" transform="translate(-.664 -.664)scale(1.083)"><g clip-path="url(#SVGLDDy1zaf)"><path class="ty-94vbny"/></g></g><path transform="translate(-.664 -.664)scale(1.083)" class="bthmbv1_g"/></g>`,
		"fallback": "kubai-duotone:cocktail",
	});
}

export default Component;
