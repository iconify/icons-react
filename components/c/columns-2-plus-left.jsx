import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/ar8erxk7w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ar8erxk7w"/>`,
		"fallback": "vadivam:columns-2-plus-left",
	});
}

export default Component;
