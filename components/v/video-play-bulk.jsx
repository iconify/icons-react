import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cen3aibkt.css';
import '../../css/c/ctrl_yvii.css';
import '../../css/g/gshymfblm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="cen3aibkt"/><path class="ctrl_yvii"/><path class="gshymfblm"/></g>`,
		"fallback": "fmicon:video-play-bulk",
	});
}

export default Component;
