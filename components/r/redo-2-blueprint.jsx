import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/t/tsa0s0bak.css';
import '../../css/h/hzf8r5brw.css';
import '../../css/g/gsojxl4iq.css';
import '../../css/c/c6ih25bxb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="tsa0s0bak wm-deco"/><path class="hzf8r5brw wm-deco"/><path class="gsojxl4iq"/><path class="c6ih25bxb"/></g>`,
		"fallback": "withicons:redo-2-blueprint",
	});
}

export default Component;
