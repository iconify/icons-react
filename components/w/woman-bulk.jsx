import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xpkfmdbpy.css';
import '../../css/d/dio35_bes.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="xpkfmdbpy"/><path class="dio35_bes"/></g>`,
		"fallback": "fmicon:woman-bulk",
	});
}

export default Component;
