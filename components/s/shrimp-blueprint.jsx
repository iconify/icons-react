import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/m/mpgrsdwrf.css';
import '../../css/d/dk4za7bzt.css';
import '../../css/e/e7zlu98jx.css';
import '../../css/m/mhdladjik.css';
import '../../css/c/cedyml3uh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="mpgrsdwrf wm-deco"/><path class="dk4za7bzt wm-deco"/><path class="e7zlu98jx wm-k"/><path class="mhdladjik wm-a"/><circle class="cedyml3uh"/></g>`,
		"fallback": "withicons:shrimp-blueprint",
	});
}

export default Component;
