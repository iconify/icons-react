import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s92ojebua.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="s92ojebua"/>`,
		"fallback": "fmicon:folder-twotone",
	});
}

export default Component;
