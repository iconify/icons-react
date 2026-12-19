import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tocjribdy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tocjribdy"/>`,
		"fallback": "qingicon:bezier-ease-out",
	});
}

export default Component;
