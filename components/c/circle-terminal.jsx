import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mdh50bbvb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mdh50bbvb"/>`,
		"fallback": "qingicon:circle-terminal",
	});
}

export default Component;
