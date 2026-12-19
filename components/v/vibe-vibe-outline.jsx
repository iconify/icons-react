import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/x_sv5b0le.css';
import '../../css/m/muh2glplc.css';
import '../../css/z/zwdnbt15a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="x_sv5b0le"/><path class="muh2glplc"/><path class="zwdnbt15a"/></g>`,
		"fallback": "fmicon:vibe-vibe-outline",
	});
}

export default Component;
