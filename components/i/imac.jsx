import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rz9apk88n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rz9apk88n"/>`,
		"fallback": "qingicon:imac",
	});
}

export default Component;
