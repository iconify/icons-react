import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/ouo9gdc9e.css';
import '../../css/f/f20zuk91b.css';
import '../../css/n/nlfqqub6j.css';
import '../../css/c/cjchekbbr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ouo9gdc9e"/><path class="f20zuk91b"/><path class="nlfqqub6j"/><path class="cjchekbbr"/></g>`,
		"fallback": "fmicon:wallet-remove-bulk",
	});
}

export default Component;
