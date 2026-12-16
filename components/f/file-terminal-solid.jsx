import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vbxc8abdu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vbxc8abdu"/>`,
		"fallback": "withicons:file-terminal-solid",
	});
}

export default Component;
