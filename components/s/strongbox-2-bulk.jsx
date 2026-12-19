import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tth3z9bhk.css';
import '../../css/a/akb0xccng.css';
import '../../css/l/l1cpfojfc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="tth3z9bhk"/><path class="akb0xccng"/><path class="l1cpfojfc"/></g>`,
		"fallback": "fmicon:strongbox-2-bulk",
	});
}

export default Component;
