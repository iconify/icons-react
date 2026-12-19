import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/am6ra7bef.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="am6ra7bef"/>`,
		"fallback": "qingicon:2-ellipses-4",
	});
}

export default Component;
