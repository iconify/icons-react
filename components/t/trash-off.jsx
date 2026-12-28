import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/luj8cj2wv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="luj8cj2wv"/>`,
		"fallback": "vadivam:trash-off",
	});
}

export default Component;
