import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/eln4as0er.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="eln4as0er"/>`,
		"fallback": "qingicon:coins",
	});
}

export default Component;
