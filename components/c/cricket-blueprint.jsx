import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/x/xj-07jblj.css';
import '../../css/o/o7-ag87sb.css';
import '../../css/j/jc4v98bds.css';
import '../../css/n/nx3kk67kh.css';
import '../../css/n/n6sq8zm_s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="wm-deco xj-07jblj"/><path class="o7-ag87sb wm-deco"/><path class="jc4v98bds wm-deco"/><path class="nx3kk67kh wm-k"/><path class="n6sq8zm_s wm-a"/></g>`,
		"fallback": "withicons:cricket-blueprint",
	});
}

export default Component;
