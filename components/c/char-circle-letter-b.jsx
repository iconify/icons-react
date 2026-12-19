import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yn86kwbjm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yn86kwbjm"/>`,
		"fallback": "qingicon:char-circle-letter-b",
	});
}

export default Component;
