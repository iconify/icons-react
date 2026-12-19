import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/w3zk2kb-f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="w3zk2kb-f"/>`,
		"fallback": "qingicon:uikit-steps",
	});
}

export default Component;
