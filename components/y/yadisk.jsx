import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vapz91r3m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="vapz91r3m"/>`,
		"fallback": "thesvg:yadisk",
	});
}

export default Component;
