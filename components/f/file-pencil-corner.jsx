import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/o-qpr0q8o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="o-qpr0q8o"/>`,
		"fallback": "qingicon:file-pencil-corner",
	});
}

export default Component;
