import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wzwojvbfj.css';
import '../../css/u/u3q2kh1ju.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="wzwojvbfj"/><path class="u3q2kh1ju"/></g>`,
		"fallback": "fmicon:setting-2-bulk",
	});
}

export default Component;
