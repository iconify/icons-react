import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/zdb9plbcw.css';
import '../../css/a/aai0ctg2u.css';
import '../../css/h/hjmjuubtj.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><clipPath id="SVG2KIbe7oB" clipPathUnits="userSpaceOnUse"><path class="zdb9plbcw"/></clipPath></defs><path class="aai0ctg2u"/><g clip-path="url(#SVG2KIbe7oB)"><path class="hjmjuubtj"/></g></g>`,
		"fallback": "kubai-duotone:navigation",
	});
}

export default Component;
