import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/u9b95gb_o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="u9b95gb_o"/>`,
		"fallback": "qingicon:battery-error-2-l",
	});
}

export default Component;
