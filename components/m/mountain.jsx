import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/e1cdj1bcf.css';
import '../../css/i/i52hpsbpi.css';
import '../../css/f/fciizoafa.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><clipPath id="SVGrN1bCd0u" clipPathUnits="userSpaceOnUse"><path class="e1cdj1bcf"/></clipPath></defs><path class="i52hpsbpi"/><g clip-path="url(#SVGrN1bCd0u)"><path class="fciizoafa"/></g></g>`,
		"fallback": "kubai-duotone:mountain",
	});
}

export default Component;
