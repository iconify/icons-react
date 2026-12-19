import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p65yi0b-v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="p65yi0b-v"/>`,
		"fallback": "qingicon:home-roof-shield",
	});
}

export default Component;
