import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zoz5jqb0z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zoz5jqb0z"/>`,
		"fallback": "qingicon:stacked-top",
	});
}

export default Component;
