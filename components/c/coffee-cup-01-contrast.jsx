import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jwsaofb9e.css';
import '../../css/q/qy37gyb6a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jwsaofb9e"/><path class="qy37gyb6a"/>`,
		"fallback": "pikaicons:coffee-cup-01-contrast",
	});
}

export default Component;
