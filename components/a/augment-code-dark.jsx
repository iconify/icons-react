import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1mjunbsu.css';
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
		"content": `<g class="n1mjunbsu"><path class="w07avqqln"/><path class="tp1lwkbxq"/></g>`,
		"fallback": "thesvg-color:augment-code-dark",
	});
}

export default Component;
