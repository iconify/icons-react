import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wo7qlachw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wo7qlachw"/>`,
		"fallback": "qingicon:drop-shadow-down",
	});
}

export default Component;
