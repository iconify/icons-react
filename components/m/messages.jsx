import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h01tyzbfu.css';
import '../../css/r/rvpszrbxv.css';
import '../../css/f/faoz11kym.css';
import '../../css/m/mxye19r6y.css';
import '../../css/e/e-79oyvzt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="h01tyzbfu"><path class="rvpszrbxv"/><path class="faoz11kym"/><path class="mxye19r6y"/><path class="e-79oyvzt"/></g>`,
		"fallback": "biskit:messages",
	});
}

export default Component;
