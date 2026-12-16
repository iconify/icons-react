import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/o/o549mhbmf.css';
import '../../css/x/x4avexb5z.css';
import '../../css/m/m0rzqfbsp.css';
import '../../css/q/q7tjekyuu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="o549mhbmf"/><path class="wm-k x4avexb5z"/><path class="m0rzqfbsp wm-k"/><path class="q7tjekyuu wm-s"/></g>`,
		"fallback": "withicons:red-envelope-sketch",
	});
}

export default Component;
