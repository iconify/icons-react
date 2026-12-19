import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hh78iub7u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hh78iub7u"/>`,
		"fallback": "qingicon:square-chevron-right-left",
	});
}

export default Component;
