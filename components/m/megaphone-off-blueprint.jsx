import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/r/r7owsacul.css';
import '../../css/a/ati-5jsyo.css';
import '../../css/p/pzpf6qbfw.css';
import '../../css/q/q8wkfsbuk.css';
import '../../css/z/zhybnub4h.css';
import '../../css/b/b83hx2bbd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="r7owsacul wm-deco"/><path class="ati-5jsyo wm-deco"/><path class="pzpf6qbfw wm-k"/><path class="q8wkfsbuk wm-k"/><path class="wm-a zhybnub4h"/><path class="b83hx2bbd wm-s"/></g>`,
		"fallback": "withicons:megaphone-off-blueprint",
	});
}

export default Component;
