import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/ncm68-pah.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ncm68-pah"/>`,
		"fallback": "vadivam:cheese",
	});
}

export default Component;
