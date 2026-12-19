import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/h931ybbsu.css';
import '../../css/g/gmlogsblv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="h931ybbsu"/><path class="gmlogsblv"/></g>`,
		"fallback": "fmicon:previous-outline",
	});
}

export default Component;
