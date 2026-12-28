import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nig7vc92w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nig7vc92w"/>`,
		"fallback": "vadivam:book-plus",
	});
}

export default Component;
