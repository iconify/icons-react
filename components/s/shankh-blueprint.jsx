import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/x/xj-07jblj.css';
import '../../css/o/o7-ag87sb.css';
import '../../css/c/cgx6c4big.css';
import '../../css/s/sjq5o4b7n.css';
import '../../css/u/uo4uakboo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="wm-deco xj-07jblj"/><path class="o7-ag87sb wm-deco"/><path class="cgx6c4big wm-k"/><path class="sjq5o4b7n wm-k"/><path class="uo4uakboo wm-a"/></g>`,
		"fallback": "withicons:shankh-blueprint",
	});
}

export default Component;
