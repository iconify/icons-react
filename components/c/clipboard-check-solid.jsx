import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bces06anm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="bces06anm"/>`,
		"fallback": "pikaicons:clipboard-check-solid",
	});
}

export default Component;
