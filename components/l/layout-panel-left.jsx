import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/f/fp86zkb2i.css';
import '../../css/v/vi9-mnb7h.css';
import '../../css/a/aajngcbkq.css';
import '../../css/l/l9e1ic8-o.css';
import '../../css/t/tlwaqzrxr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="fp86zkb2i wm-shadow"/><path class="vi9-mnb7h wm-shadow"/><path class="aajngcbkq"/><path class="l9e1ic8-o"/><path class="tlwaqzrxr"/></g>`,
		"fallback": "withicons-brutal:layout-panel-left",
	});
}

export default Component;
