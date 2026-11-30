import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/jxh_rob3g.css';
import '../../css/a/a7zxiwbmc.css';
import '../../css/y/ylx2vbiji.css';
import '../../css/j/j4rqhccjy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="jxh_rob3g"/><path class="a7zxiwbmc"/><path class="ylx2vbiji"/><path class="j4rqhccjy"/></g>`,
		"fallback": "kubai-line:wand",
	});
}

export default Component;
