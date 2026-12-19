import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ap2ilbblh.css';
import '../../css/v/vmob4gdwj.css';
import '../../css/y/yt52l-vof.css';
import '../../css/m/m-wno-b6v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ap2ilbblh"/><path class="vmob4gdwj"/><path class="yt52l-vof"/><path class="m-wno-b6v"/></g>`,
		"fallback": "fmicon:dai-dai-bulk",
	});
}

export default Component;
