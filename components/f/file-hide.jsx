import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ia6eblb4q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ia6eblb4q"/>`,
		"fallback": "qingicon:file-hide",
	});
}

export default Component;
