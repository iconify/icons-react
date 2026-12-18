import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vs49ztb7h.css';
import '../../css/b/b81i50bei.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vs49ztb7h"/><path class="b81i50bei"/>`,
		"fallback": "pikaicons:purse-bag-contrast",
	});
}

export default Component;
