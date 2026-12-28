import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lnlaz9mts.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lnlaz9mts"/>`,
		"fallback": "vadivam:book-text",
	});
}

export default Component;
