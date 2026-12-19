import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gbz239b7n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gbz239b7n"/>`,
		"fallback": "qingicon:uikit-tooltip",
	});
}

export default Component;
