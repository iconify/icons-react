import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jgqxesb3u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jgqxesb3u"/>`,
		"fallback": "qingicon:folder-open-2",
	});
}

export default Component;
