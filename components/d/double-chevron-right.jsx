import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a3swbh4fb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a3swbh4fb"/>`,
		"fallback": "biskit:double-chevron-right",
	});
}

export default Component;
