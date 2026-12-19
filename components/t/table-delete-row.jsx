import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fhs69zbln.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fhs69zbln"/>`,
		"fallback": "qingicon:table-delete-row",
	});
}

export default Component;
