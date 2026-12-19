import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/naqp7sb5b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="naqp7sb5b"/>`,
		"fallback": "qingicon:file-settings",
	});
}

export default Component;
