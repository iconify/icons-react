import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/izde79mdx.css';
import '../../css/r/rimejbopd.css';
import '../../css/c/c0bqt0w7b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="izde79mdx"/><path class="rimejbopd"/><path class="c0bqt0w7b"/></g>`,
		"fallback": "fmicon:lamp-outline",
	});
}

export default Component;
