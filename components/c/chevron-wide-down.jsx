import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zr4veyb0f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zr4veyb0f"/>`,
		"fallback": "qingicon:chevron-wide-down",
	});
}

export default Component;
