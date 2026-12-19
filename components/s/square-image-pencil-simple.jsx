import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bb2jjz_io.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bb2jjz_io"/>`,
		"fallback": "qingicon:square-image-pencil-simple",
	});
}

export default Component;
