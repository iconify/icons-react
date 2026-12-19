import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/m4m4cizzr.css';
import '../../css/l/l522yabfq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="m4m4cizzr"/><path class="l522yabfq"/></g>`,
		"fallback": "fmicon:shield-cross-bulk",
	});
}

export default Component;
