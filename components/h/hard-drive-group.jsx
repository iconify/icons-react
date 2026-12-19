import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bzdt69x8u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bzdt69x8u"/>`,
		"fallback": "qingicon:hard-drive-group",
	});
}

export default Component;
