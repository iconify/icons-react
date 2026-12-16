import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/j/j0xsqqb6z.css';
import '../../css/x/xb-38_-2l.css';
import '../../css/m/mqkdpt3im.css';
import '../../css/m/mrbjajj3q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="j0xsqqb6z"/><path class="wm-shadow xb-38_-2l"/><path class="mqkdpt3im"/><path class="mrbjajj3q"/></g>`,
		"fallback": "withicons:peach-engrave",
	});
}

export default Component;
