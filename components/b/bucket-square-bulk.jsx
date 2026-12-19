import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tth3z9bhk.css';
import '../../css/f/fkm5lpbun.css';
import '../../css/q/q8bek7pgr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="tth3z9bhk"/><path class="fkm5lpbun"/><path class="q8bek7pgr"/></g>`,
		"fallback": "fmicon:bucket-square-bulk",
	});
}

export default Component;
