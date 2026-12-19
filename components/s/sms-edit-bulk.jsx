import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xvm-3ccxy.css';
import '../../css/r/rbn6kkbvm.css';
import '../../css/i/i6mu0490h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="xvm-3ccxy"/><path class="rbn6kkbvm"/><path class="i6mu0490h"/></g>`,
		"fallback": "fmicon:sms-edit-bulk",
	});
}

export default Component;
