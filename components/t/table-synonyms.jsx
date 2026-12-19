import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h18s8_r0m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="h18s8_r0m"/>`,
		"fallback": "qingicon:table-synonyms",
	});
}

export default Component;
