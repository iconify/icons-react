import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/oi_1i2b-r.css';
import '../../css/q/q5ukrrb4h.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/c/cvt49cb2r.css';
import '../../css/j/j5tmklbel.css';
import '../../css/k/k9uuk5biv.css';
import '../../css/f/f7y9-sblg.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><clipPath id="SVGQeLMSbFq" clipPathUnits="userSpaceOnUse"><path class="oi_1i2b-r"/></clipPath><clipPath id="SVGFUDh1PCf" clipPathUnits="userSpaceOnUse"><path class="q5ukrrb4h"/></clipPath><mask id="SVGddNtybrq" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><g clip-path="url(#SVGFUDh1PCf)"><path class="cvt49cb2r"/></g></mask></defs><g clip-path="url(#SVGQeLMSbFq)" mask="url(#SVGddNtybrq)"><path class="j5tmklbel"/></g><g clip-path="url(#SVGFUDh1PCf)"><path class="k9uuk5biv"/></g><path class="f7y9-sblg"/></g>`,
		"fallback": "kubai-duotone:notepad",
	});
}

export default Component;
