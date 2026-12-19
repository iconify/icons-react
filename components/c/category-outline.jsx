import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/dgnnq-9hf.css';
import '../../css/q/qyyhfnb7a.css';
import '../../css/e/e98zpwt4w.css';
import '../../css/r/rgj48jfdl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="dgnnq-9hf"/><path class="qyyhfnb7a"/><path class="e98zpwt4w"/><path class="rgj48jfdl"/></g>`,
		"fallback": "fmicon:category-outline",
	});
}

export default Component;
