import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xy3nfobms.css';
import '../../css/r/rtdpbcxdo.css';
import '../../css/k/kozof-gqr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xy3nfobms"/><circle class="rtdpbcxdo"/><circle class="kozof-gqr"/></g>`,
		"fallback": "lucide:users-plus",
	});
}

export default Component;
