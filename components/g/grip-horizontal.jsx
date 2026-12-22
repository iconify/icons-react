import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/h78yvcbtn.css';
import '../../css/t/tboxcbbsx.css';
import '../../css/a/asyvrbcdr.css';
import '../../css/c/cbb51pbet.css';
import '../../css/n/nls6v8bzv.css';
import '../../css/i/iui2g9btx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="h78yvcbtn"/><path class="tboxcbbsx"/><path class="asyvrbcdr"/><path class="cbb51pbet"/><path class="nls6v8bzv"/><path class="iui2g9btx"/></g>`,
		"fallback": "kubai-line:grip-horizontal",
	});
}

export default Component;
