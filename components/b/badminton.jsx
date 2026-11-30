import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/y77r8bcom.css';
import '../../css/m/mt9ir4b4y.css';
import '../../css/k/k8q4-p0bw.css';
import '../../css/s/sjtggb-gm.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><clipPath id="SVGFnYmFbrh" clipPathUnits="userSpaceOnUse"><path class="y77r8bcom"/></clipPath></defs><path class="mt9ir4b4y"/><g clip-path="url(#SVGFnYmFbrh)"><path class="k8q4-p0bw"/></g><path class="sjtggb-gm"/></g>`,
		"fallback": "kubai-duotone:badminton",
	});
}

export default Component;
