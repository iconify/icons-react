import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fssc-pk8q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fssc-pk8q"/>`,
		"fallback": "pikaicons:folder-solid",
	});
}

export default Component;
