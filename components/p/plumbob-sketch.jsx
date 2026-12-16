import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/a/a8yervbef.css';
import '../../css/o/ocsc2fb7j.css';
import '../../css/z/zyzndac2u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="a8yervbef wm-k"/><path class="ocsc2fb7j wm-k"/><path class="wm-a zyzndac2u"/></g>`,
		"fallback": "withicons:plumbob-sketch",
	});
}

export default Component;
