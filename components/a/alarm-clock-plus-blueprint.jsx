import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/u/ugxv4_b0y.css';
import '../../css/f/fyli06gyn.css';
import '../../css/q/qhj6u7bmm.css';
import '../../css/j/jk7ggdcef.css';
import '../../css/g/ghyktpbhu.css';
import '../../css/d/d4kxx6brb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="ugxv4_b0y wm-deco"/><path class="fyli06gyn wm-deco"/><path class="qhj6u7bmm wm-deco"/><path class="jk7ggdcef wm-k"/><path class="ghyktpbhu wm-a"/><path class="d4kxx6brb wm-s"/></g>`,
		"fallback": "withicons:alarm-clock-plus-blueprint",
	});
}

export default Component;
