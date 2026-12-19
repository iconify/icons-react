import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/w_1jixenq.css';
import '../../css/a/aj72ruwua.css';
import '../../css/v/v8_eyvo5v.css';
import '../../css/k/k2zi9nbds.css';
import '../../css/y/yq52-emle.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="w_1jixenq"/><path class="aj72ruwua"/><path class="v8_eyvo5v"/><path class="k2zi9nbds"/><path class="yq52-emle"/></g>`,
		"fallback": "fmicon:note-2-bulk",
	});
}

export default Component;
