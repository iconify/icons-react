import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l-390lb0n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l-390lb0n"/>`,
		"fallback": "vadivam:user-round-star",
	});
}

export default Component;
