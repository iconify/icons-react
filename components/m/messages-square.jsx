import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/c/czie_pw_y.css';
import '../../css/k/klwglltma.css';
import '../../css/z/zgkw44bkb.css';
import '../../css/p/p51hs4bnq.css';
import '../../css/m/myk7sccaz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="czie_pw_y wm-shadow"/><path class="klwglltma wm-shadow"/><path class="zgkw44bkb"/><path class="p51hs4bnq"/><path class="myk7sccaz"/></g>`,
		"fallback": "withicons-brutal:messages-square",
	});
}

export default Component;
