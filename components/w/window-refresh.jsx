import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dwhk17bml.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dwhk17bml"/>`,
		"fallback": "qingicon:window-refresh",
	});
}

export default Component;
