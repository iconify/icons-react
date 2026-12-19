import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/op4u6ccte.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="op4u6ccte"/>`,
		"fallback": "qingicon:file-close-corner",
	});
}

export default Component;
