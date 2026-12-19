import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/e/eevenmb9k.css';
import '../../css/d/dl5td8b2v.css';
import '../../css/l/ld-f_ndth.css';
import '../../css/h/hsn02site.css';
import '../../css/c/cmhz3gp3d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="eevenmb9k"/><path class="dl5td8b2v"/><path class="ld-f_ndth"/><path class="hsn02site"/><path class="cmhz3gp3d"/></g>`,
		"fallback": "fmicon:strongbox-2-outline",
	});
}

export default Component;
