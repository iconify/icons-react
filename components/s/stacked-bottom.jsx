import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zli0jc2qt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zli0jc2qt"/>`,
		"fallback": "qingicon:stacked-bottom",
	});
}

export default Component;
