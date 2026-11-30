import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/e3bgwy-xz.css';
import '../../css/f/fz7g5p10n.css';
import '../../css/x/xp_solbzn.css';
import '../../css/w/wlkvu8bcn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="e3bgwy-xz"/><path class="fz7g5p10n"/><path class="xp_solbzn"/><path class="wlkvu8bcn"/></g>`,
		"fallback": "kubai-line:passkey",
	});
}

export default Component;
