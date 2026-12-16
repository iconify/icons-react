import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/y/y1m-4jb1g.css';
import '../../css/j/j1ljob4as.css';
import '../../css/p/p-vfdnbwn.css';
import '../../css/u/uuecqeb2l.css';
import '../../css/b/b4rbrybwm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="y1m-4jb1g"/><path class="j1ljob4as wm-k"/><path class="p-vfdnbwn wm-a"/><path class="uuecqeb2l wm-k"/><path class="b4rbrybwm wm-a"/></g>`,
		"fallback": "withicons:message-circle-reply-sketch",
	});
}

export default Component;
