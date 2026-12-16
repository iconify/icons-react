import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/j/jket-ldql.css';
import '../../css/m/m46noxbdu.css';
import '../../css/c/c4nkuebiu.css';
import '../../css/t/txps97bxr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="jket-ldql"/><path class="m46noxbdu wm-shadow"/><path class="c4nkuebiu"/><path class="txps97bxr wm-k"/></g>`,
		"fallback": "withicons:pretzel-engrave",
	});
}

export default Component;
