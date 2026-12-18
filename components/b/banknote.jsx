import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pc2n71bss.css';
import '../../css/v/vi1-mo6xt.css';
import '../../css/b/bo4dp42ta.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="pc2n71bss"/><path class="vi1-mo6xt"/><path class="bo4dp42ta"/></g>`,
		"fallback": "kubai-line:banknote",
	});
}

export default Component;
