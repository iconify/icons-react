import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hurwqt2ne.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hurwqt2ne"/>`,
		"fallback": "qingicon:collapse-diagonal-flip",
	});
}

export default Component;
