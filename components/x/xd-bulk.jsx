import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tth3z9bhk.css';
import '../../css/a/a_2qc51uk.css';
import '../../css/e/enla6ib1b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="tth3z9bhk"/><path class="a_2qc51uk"/><path class="enla6ib1b"/></g>`,
		"fallback": "fmicon:xd-bulk",
	});
}

export default Component;
