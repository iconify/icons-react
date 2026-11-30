import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mwu88hboe.css';
import '../../css/z/zmuljubko.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/a/an4tzacky.css';
import '../../css/j/j20ig_gnv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="mwu88hboe"/><path class="zmuljubko"/><path class="sxs-rfblv"/><path class="an4tzacky"/><path class="j20ig_gnv"/></g>`,
		"fallback": "kineticons:sticky-note-off-duotone",
	});
}

export default Component;
