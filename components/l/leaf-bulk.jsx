import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/agl_bzb7z.css';
import '../../css/x/x5ou84b_d.css';
import '../../css/m/mds7mnb2k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="agl_bzb7z"/><path class="x5ou84b_d"/><path class="mds7mnb2k"/></g>`,
		"fallback": "fmicon:leaf-bulk",
	});
}

export default Component;
