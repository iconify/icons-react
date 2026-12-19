import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/dfejlwb1j.css';
import '../../css/b/bval5vn0a.css';
import '../../css/v/vhwjgtp8v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="dfejlwb1j"/><path class="bval5vn0a"/><path class="vhwjgtp8v"/></g>`,
		"fallback": "fmicon:crown-2-bulk",
	});
}

export default Component;
