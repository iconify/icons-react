import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/ku8vd2fgi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ku8vd2fgi"/>`,
		"fallback": "qingicon:char-square-letter-x",
	});
}

export default Component;
