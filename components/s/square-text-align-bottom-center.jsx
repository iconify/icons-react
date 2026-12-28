import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sgg19qbtu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sgg19qbtu"/>`,
		"fallback": "vadivam:square-text-align-bottom-center",
	});
}

export default Component;
