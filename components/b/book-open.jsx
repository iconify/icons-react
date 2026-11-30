import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bg2ejdbaq.css';
import '../../css/t/tnkd1mbmj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="bg2ejdbaq"/><path class="tnkd1mbmj"/></g>`,
		"fallback": "kineticons:book-open",
	});
}

export default Component;
