import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/x/x4lm6um3l.css';
import '../../css/c/cf3uzcrzx.css';
import '../../css/u/u7wa-qbyl.css';
import '../../css/b/bkp7q4bak.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="wm-deco x4lm6um3l"/><path class="cf3uzcrzx wm-deco"/><path class="u7wa-qbyl wm-k"/><path class="bkp7q4bak wm-a"/></g>`,
		"fallback": "withicons:layout-panel-left-blueprint",
	});
}

export default Component;
