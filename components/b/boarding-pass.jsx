import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/e-evdy1yi.css';
import '../../css/t/twawg9m-b.css';
import '../../css/t/ttg452bci.css';
import '../../css/z/zkwf16bxx.css';
import '../../css/w/wfcw-lvqy.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><clipPath id="SVGV8oMBdsf" clipPathUnits="userSpaceOnUse"><path class="e-evdy1yi"/></clipPath><clipPath id="SVGcboFmcPY" clipPathUnits="userSpaceOnUse"><path class="twawg9m-b"/></clipPath></defs><g clip-path="url(#SVGV8oMBdsf)"><path class="ttg452bci"/></g><g clip-path="url(#SVGcboFmcPY)"><path class="zkwf16bxx"/></g><path class="wfcw-lvqy"/></g>`,
		"fallback": "kubai-duotone:boarding-pass",
	});
}

export default Component;
