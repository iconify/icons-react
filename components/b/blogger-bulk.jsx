import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hask4umlf.css';
import '../../css/t/tth3z9bhk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="hask4umlf"/><path class="tth3z9bhk"/></g>`,
		"fallback": "fmicon:blogger-bulk",
	});
}

export default Component;
