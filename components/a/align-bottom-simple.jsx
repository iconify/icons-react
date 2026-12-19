import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a5zwclb7j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a5zwclb7j"/>`,
		"fallback": "qingicon:align-bottom-simple",
	});
}

export default Component;
