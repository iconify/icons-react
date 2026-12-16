import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/i/i8nirebvx.css';
import '../../css/p/p765mccof.css';
import '../../css/d/dziozx41z.css';
import '../../css/p/p036lacck.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="i8nirebvx wm-k"/><path class="p765mccof wm-shadow"/><path class="dziozx41z wm-k"/><path class="p036lacck wm-a"/></g>`,
		"fallback": "withicons:sky-lantern-engrave",
	});
}

export default Component;
