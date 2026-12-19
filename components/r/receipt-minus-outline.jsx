import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/ik1skjm5h.css';
import '../../css/d/dkh97hbui.css';
import '../../css/z/zjc1hef7l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ik1skjm5h"/><path class="dkh97hbui"/><path class="zjc1hef7l"/></g>`,
		"fallback": "fmicon:receipt-minus-outline",
	});
}

export default Component;
