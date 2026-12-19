import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mg1znrc7s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mg1znrc7s"/>`,
		"fallback": "qingicon:window-link",
	});
}

export default Component;
