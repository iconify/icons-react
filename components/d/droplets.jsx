import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/m/mnuw4ef5b.css';
import '../../css/c/c4iee2czi.css';
import '../../css/y/y93jizq5z.css';
import '../../css/b/bfur1pbbl.css';
import '../../css/o/op_9g0fea.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVG0oT3gbrM" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="mnuw4ef5b"/></mask><mask id="SVGQGaWAeQn" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="c4iee2czi"/></mask></defs><g mask="url(#SVGQGaWAeQn)" transform="translate(-.664 -.664)scale(1.083)"><g mask="url(#SVG0oT3gbrM)"><path class="y93jizq5z"/></g></g><path transform="translate(-.664 -.664)scale(1.083)" class="bfur1pbbl"/><path transform="translate(-.664 -.664)scale(1.083)" class="op_9g0fea"/></g>`,
		"fallback": "kubai-duotone:droplets",
	});
}

export default Component;
