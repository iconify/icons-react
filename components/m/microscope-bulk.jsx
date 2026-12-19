import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/j3q31obpi.css';
import '../../css/i/iy-embczi.css';
import '../../css/l/lrc_m8b-f.css';
import '../../css/p/p8f-ksbpe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="j3q31obpi"/><path class="iy-embczi"/><path class="lrc_m8b-f"/><path class="p8f-ksbpe"/></g>`,
		"fallback": "fmicon:microscope-bulk",
	});
}

export default Component;
