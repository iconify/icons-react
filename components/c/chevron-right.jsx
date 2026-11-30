import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zja_6bc6y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zja_6bc6y"/>`,
		"fallback": "kineticons:chevron-right",
	});
}

export default Component;
