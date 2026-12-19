import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/l6fix4byb.css';
import '../../css/w/wdl-ttwhv.css';
import '../../css/q/qqytfkbju.css';
import '../../css/n/n-_1c1v5l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="l6fix4byb"/><path class="wdl-ttwhv"/><path class="qqytfkbju"/><path class="n-_1c1v5l"/></g>`,
		"fallback": "fmicon:document-code-bulk",
	});
}

export default Component;
