import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/u/ub36hfbpl.css';
import '../../css/k/k2dtfkbeq.css';
import '../../css/v/vc5fp_btd.css';
import '../../css/r/rdwd30q_d.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><clipPath id="SVGboWdxcwy" clipPathUnits="userSpaceOnUse"><path class="ub36hfbpl"/></clipPath></defs><path class="k2dtfkbeq"/><g clip-path="url(#SVGboWdxcwy)"><path class="vc5fp_btd"/></g><path class="rdwd30q_d"/></g>`,
		"fallback": "kubai-duotone:cheese",
	});
}

export default Component;
