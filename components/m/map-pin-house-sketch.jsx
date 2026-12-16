import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/t/t3eepvbcp.css';
import '../../css/l/lpml80bui.css';
import '../../css/q/qx87klytj.css';
import '../../css/i/ixn3-dbar.css';
import '../../css/m/m42nm4k5s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="t3eepvbcp"/><path class="lpml80bui wm-k"/><path class="qx87klytj wm-a"/><path class="ixn3-dbar wm-k"/><path class="m42nm4k5s wm-a"/></g>`,
		"fallback": "withicons:map-pin-house-sketch",
	});
}

export default Component;
