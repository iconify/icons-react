import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/catwbrjoh.css';
import '../../css/z/zbivife-a.css';
import '../../css/r/rbn6kkbvm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="catwbrjoh"/><path class="zbivife-a"/><path class="rbn6kkbvm"/></g>`,
		"fallback": "fmicon:sms-tracking-bulk",
	});
}

export default Component;
