import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/ik1skjm5h.css';
import '../../css/g/gevnvjalb.css';
import '../../css/z/zjc1hef7l.css';
import '../../css/i/icfuc1l9i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ik1skjm5h"/><path class="gevnvjalb"/><path class="zjc1hef7l"/><path class="icfuc1l9i"/></g>`,
		"fallback": "fmicon:receipt-add-outline",
	});
}

export default Component;
