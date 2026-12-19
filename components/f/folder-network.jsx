import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/aakt0pbjj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="aakt0pbjj"/>`,
		"fallback": "qingicon:folder-network",
	});
}

export default Component;
