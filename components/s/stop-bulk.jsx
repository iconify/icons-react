import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vd5yldbjy.css';
import '../../css/s/sz-_rmn1a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="vd5yldbjy"/><path class="sz-_rmn1a"/></g>`,
		"fallback": "fmicon:stop-bulk",
	});
}

export default Component;
