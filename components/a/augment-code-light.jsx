import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/w07avqqln.css';
import '../../css/t/tp1lwkbxq.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="w07avqqln"/><path class="tp1lwkbxq"/>`,
		"fallback": "thesvg-color:augment-code-light",
	});
}

export default Component;
