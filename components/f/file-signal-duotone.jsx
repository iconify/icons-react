import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/oge_lhbou.css';
import '../../css/b/boz1ay-3b.css';
import '../../css/s/s_lt116qf.css';
import '../../css/p/p8j79bthn.css';
import '../../css/m/m6yadxmqd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="oge_lhbou"/><path class="oge_lhbou"/><path class="boz1ay-3b"/><path class="s_lt116qf"/><path class="p8j79bthn"/><path class="m6yadxmqd"/></g>`,
		"fallback": "kineticons:file-signal-duotone",
	});
}

export default Component;
