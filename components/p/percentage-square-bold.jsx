import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bg31cd8zx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bg31cd8zx"/>`,
		"fallback": "fmicon:percentage-square-bold",
	});
}

export default Component;
