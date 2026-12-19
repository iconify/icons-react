import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/ze4kcqb3q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ze4kcqb3q"/>`,
		"fallback": "qingicon:circles-switch",
	});
}

export default Component;
