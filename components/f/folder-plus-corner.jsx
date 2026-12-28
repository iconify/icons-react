import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nqe-71bgo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nqe-71bgo"/>`,
		"fallback": "vadivam:folder-plus-corner",
	});
}

export default Component;
