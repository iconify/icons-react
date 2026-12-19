import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/obw47mbhx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="obw47mbhx"/>`,
		"fallback": "qingicon:file-markdown",
	});
}

export default Component;
