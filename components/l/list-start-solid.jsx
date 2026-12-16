import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/epaju5bbr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="epaju5bbr"/>`,
		"fallback": "withicons:list-start-solid",
	});
}

export default Component;
