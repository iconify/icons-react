import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/ko58q35yx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ko58q35yx"/>`,
		"fallback": "qingicon:char-circle-number-0",
	});
}

export default Component;
