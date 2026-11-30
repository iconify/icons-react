import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zxwu5rbvg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zxwu5rbvg"/>`,
		"fallback": "kineticons:miro-logo",
	});
}

export default Component;
