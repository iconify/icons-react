import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sf7qaw7qy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sf7qaw7qy"/>`,
		"fallback": "qingicon:messages-square",
	});
}

export default Component;
