import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jm6-9ebxq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jm6-9ebxq"/>`,
		"fallback": "qingicon:uikit-drawer",
	});
}

export default Component;
