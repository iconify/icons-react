import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yoab0kb-m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yoab0kb-m"/>`,
		"fallback": "qingicon:cigarette-diagonal-off",
	});
}

export default Component;
