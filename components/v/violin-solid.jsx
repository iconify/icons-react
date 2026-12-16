import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bvv6puu5f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bvv6puu5f"/>`,
		"fallback": "withicons:violin-solid",
	});
}

export default Component;
