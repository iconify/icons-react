import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qn7ca0c9o.css';
import '../../css/x/x-258nbhs.css';
import '../../css/x/xd5kflbch.css';
import '../../css/g/ger_gdbcc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="qn7ca0c9o"/><path class="x-258nbhs"/><path class="xd5kflbch"/><path class="ger_gdbcc"/><path class="x-258nbhs"/></g>`,
		"fallback": "kineticons:mail-unread-duotone",
	});
}

export default Component;
