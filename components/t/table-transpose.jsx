import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rs5paglhk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rs5paglhk"/>`,
		"fallback": "qingicon:table-transpose",
	});
}

export default Component;
