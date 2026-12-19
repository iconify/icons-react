import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c9xjxcy7w.css';
import '../../css/z/zgyo0fboo.css';
import '../../css/f/fm9da2zzh.css';
import '../../css/s/suvwtxugs.css';
import '../../css/e/ew6244cld.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="c9xjxcy7w"/><path class="zgyo0fboo"/><path class="fm9da2zzh"/><path class="suvwtxugs"/><path class="ew6244cld"/></g>`,
		"fallback": "fmicon:language-square-outline",
	});
}

export default Component;
