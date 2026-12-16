import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/y/ynuwxc8ji.css';
import '../../css/j/j45dgmk_w.css';
import '../../css/f/fb9vmmbjs.css';
import '../../css/l/l50ixdlhy.css';
import '../../css/t/tcm0u8bps.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="ynuwxc8ji"/><path class="j45dgmk_w wm-k"/><path class="fb9vmmbjs wm-a"/><path class="l50ixdlhy wm-k"/><path class="tcm0u8bps wm-a"/></g>`,
		"fallback": "withicons:cake-slice-sketch",
	});
}

export default Component;
