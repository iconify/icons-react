import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tth3z9bhk.css';
import '../../css/h/h2s29pdfv.css';
import '../../css/i/ixjldabqy.css';
import '../../css/i/i5t2zabqv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="tth3z9bhk"/><path class="h2s29pdfv"/><path class="ixjldabqy"/><path class="i5t2zabqv"/></g>`,
		"fallback": "fmicon:chart-square-bulk",
	});
}

export default Component;
