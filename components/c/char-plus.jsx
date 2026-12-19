import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/o09m-_bvw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="o09m-_bvw"/>`,
		"fallback": "qingicon:char-plus",
	});
}

export default Component;
