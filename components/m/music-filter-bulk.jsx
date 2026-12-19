import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/n1nj7yblb.css';
import '../../css/o/okbwhdgkj.css';
import '../../css/x/xm1g_6quu.css';
import '../../css/l/la3pg5h8q.css';
import '../../css/o/owv39wbil.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="n1nj7yblb"/><path class="okbwhdgkj"/><path class="xm1g_6quu"/><path class="la3pg5h8q"/><path class="owv39wbil"/></g>`,
		"fallback": "fmicon:music-filter-bulk",
	});
}

export default Component;
