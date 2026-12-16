import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/n/niy85mllf.css';
import '../../css/m/mfdl30bsi.css';
import '../../css/m/moze05_ux.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="niy85mllf"/><path class="mfdl30bsi wm-k"/><path class="moze05_ux wm-a"/></g>`,
		"fallback": "withicons:layout-panel-left-sketch",
	});
}

export default Component;
