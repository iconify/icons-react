import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/cs9h02b6w.css';
import '../../css/r/rm26clbar.css';
import '../../css/o/os-0dpb7t.css';
import '../../css/k/kvsl8oe-p.css';
import '../../css/j/jk32g6b_a.css';
import '../../css/r/redxguteq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="cs9h02b6w wm-k"/><path class="rm26clbar wm-deco"/><path class="os-0dpb7t wm-k"/><path class="kvsl8oe-p wm-k"/><path class="jk32g6b_a wm-shadow"/><path class="redxguteq wm-shine"/></g>`,
		"fallback": "withicons-valentine:file-symlink",
	});
}

export default Component;
