import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p0i69criu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="p0i69criu"/>`,
		"fallback": "thesvg-color:yadisk",
	});
}

export default Component;
