import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uzeak1b0f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uzeak1b0f"/>`,
		"fallback": "qingicon:file-text",
	});
}

export default Component;
