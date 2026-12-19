import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/ibb0zbc2e.css';
import '../../css/j/jt__t-b3i.css';
import '../../css/d/derm-0biu.css';
import '../../css/u/uz4zxybxf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ibb0zbc2e"/><path class="jt__t-b3i"/><path class="derm-0biu"/><path class="uz4zxybxf"/></g>`,
		"fallback": "fmicon:note-favorite-bold",
	});
}

export default Component;
