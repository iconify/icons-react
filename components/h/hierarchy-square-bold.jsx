import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gb_68bbvy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gb_68bbvy"/>`,
		"fallback": "fmicon:hierarchy-square-bold",
	});
}

export default Component;
