import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/q/qg-sx0bkd.css';
import '../../css/a/ajf_1kzdt.css';
import '../../css/q/qmauy_88m.css';
import '../../css/b/bybs_4ezy.css';
import '../../css/t/t92p3rboc.css';
import '../../css/y/yirplacck.css';
import '../../css/x/x68v5t6-n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="qg-sx0bkd wm-deco"/><path class="ajf_1kzdt wm-deco"/><path class="qmauy_88m wm-deco"/><path class="bybs_4ezy wm-k"/><path class="t92p3rboc wm-a"/><path class="wm-k yirplacck"/><path class="wm-a x68v5t6-n"/></g>`,
		"fallback": "withicons:folder-input-blueprint",
	});
}

export default Component;
