import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pbqbu098u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pbqbu098u"/>`,
		"fallback": "qingicon:bezier-ease",
	});
}

export default Component;
