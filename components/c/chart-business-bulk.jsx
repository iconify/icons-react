import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c1gmvpbxq.css';
import '../../css/q/qo6k9hbow.css';
import '../../css/m/mk214nbxn.css';
import '../../css/b/brzyotb7p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="c1gmvpbxq"/><path class="qo6k9hbow"/><path class="mk214nbxn"/><path class="brzyotb7p"/></g>`,
		"fallback": "fmicon:chart-business-bulk",
	});
}

export default Component;
