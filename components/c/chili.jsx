import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/t/tvm5rd0la.css';
import '../../css/r/r7m6a0bys.css';
import '../../css/s/so3e_7sba.css';
import '../../css/v/v1smd9dec.css';
import '../../css/t/twnryif_x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="tvm5rd0la wm-shadow"/><path class="r7m6a0bys wm-shadow"/><path class="so3e_7sba"/><path class="v1smd9dec"/><path class="twnryif_x"/></g>`,
		"fallback": "withicons-brutal:chili",
	});
}

export default Component;
