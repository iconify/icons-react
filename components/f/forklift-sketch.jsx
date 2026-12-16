import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/n/nr-ofac1o.css';
import '../../css/k/k9zaw8b0t.css';
import '../../css/h/ha-4avb9m.css';
import '../../css/n/n2umvp_3z.css';
import '../../css/y/ysxhrrbsh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="nr-ofac1o"/><path class="k9zaw8b0t wm-k"/><path class="ha-4avb9m wm-a"/><path class="n2umvp_3z wm-k"/><path class="wm-a ysxhrrbsh"/></g>`,
		"fallback": "withicons:forklift-sketch",
	});
}

export default Component;
