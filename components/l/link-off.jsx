import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/c2ywxe75p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="c2ywxe75p"/>`,
		"fallback": "vadivam:link-off",
	});
}

export default Component;
