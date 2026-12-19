import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/el3xd7brk.css';
import '../../css/a/apenfn7fs.css';
import '../../css/x/xxme0bc9p.css';
import '../../css/d/dm5zqjbbh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="el3xd7brk"/><path class="apenfn7fs"/><path class="xxme0bc9p"/><path class="dm5zqjbbh"/></g>`,
		"fallback": "fmicon:hierarchy-3-twotone",
	});
}

export default Component;
