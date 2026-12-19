import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/amdur6b9s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="amdur6b9s"/>`,
		"fallback": "qingicon:3-circles-connect",
	});
}

export default Component;
