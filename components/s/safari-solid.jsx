import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zaz88gu_e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zaz88gu_e"/>`,
		"fallback": "iconaut:safari-solid",
	});
}

export default Component;
