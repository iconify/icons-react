import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/aoej4vsqw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="aoej4vsqw"/>`,
		"fallback": "fmicon:refresh-circle-bold",
	});
}

export default Component;
