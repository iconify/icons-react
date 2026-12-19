import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/v3c5deb_s.css';
import '../../css/e/e_7-2bcjn.css';
import '../../css/m/mc85urbad.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="v3c5deb_s"/><path class="e_7-2bcjn"/><path class="mc85urbad"/></g>`,
		"fallback": "fmicon:database-bulk",
	});
}

export default Component;
