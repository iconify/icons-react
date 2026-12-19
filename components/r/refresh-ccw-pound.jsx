import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/ope_2mbqo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ope_2mbqo"/>`,
		"fallback": "qingicon:refresh-ccw-pound",
	});
}

export default Component;
