import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n0o-e8bgu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="n0o-e8bgu"/>`,
		"fallback": "qingicon:delete-trash-line",
	});
}

export default Component;
