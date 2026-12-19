import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/iadc7qblf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="iadc7qblf"/>`,
		"fallback": "qingicon:home-roof-user",
	});
}

export default Component;
