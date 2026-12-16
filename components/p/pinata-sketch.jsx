import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/n/n2515sb0n.css';
import '../../css/a/a2-hv8b7g.css';
import '../../css/k/k7aam6bux.css';
import '../../css/t/t18hn7bkf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="n2515sb0n wm-k"/><path class="a2-hv8b7g wm-a"/><path class="k7aam6bux wm-k"/><path class="t18hn7bkf wm-a"/></g>`,
		"fallback": "withicons:pinata-sketch",
	});
}

export default Component;
