import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oj8-ngbih.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oj8-ngbih"/>`,
		"fallback": "iconaut:netlify-solid",
	});
}

export default Component;
