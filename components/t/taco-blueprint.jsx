import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/w/wu_0q3fju.css';
import '../../css/h/hokzxkbtp.css';
import '../../css/v/v9_ib7bpy.css';
import '../../css/s/seyjgb31m.css';
import '../../css/s/sj8voab0n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="wm-deco wu_0q3fju"/><path class="hokzxkbtp wm-deco"/><path class="v9_ib7bpy wm-k"/><path class="seyjgb31m wm-a"/><path class="sj8voab0n wm-k"/></g>`,
		"fallback": "withicons:taco-blueprint",
	});
}

export default Component;
