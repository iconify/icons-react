import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zca85zbqu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zca85zbqu"/>`,
		"fallback": "qingicon:blend-mode-off",
	});
}

export default Component;
