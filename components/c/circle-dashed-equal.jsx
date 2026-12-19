import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t5mgjkb4w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="t5mgjkb4w"/>`,
		"fallback": "qingicon:circle-dashed-equal",
	});
}

export default Component;
