import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/w/wnmyxi-ms.css';
import '../../css/z/zmb1hmpii.css';
import '../../css/i/i-5lkfbmj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="wnmyxi-ms"/><path class="zmb1hmpii"/><path class="i-5lkfbmj"/></g>`,
		"fallback": "matita:lollipop",
	});
}

export default Component;
