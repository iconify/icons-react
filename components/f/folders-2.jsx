import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/o9nc3k-1s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="o9nc3k-1s"/>`,
		"fallback": "qingicon:folders-2",
	});
}

export default Component;
