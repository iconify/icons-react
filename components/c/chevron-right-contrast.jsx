import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/txb-v0b0l.css';
import '../../css/b/b8jddzv8o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="txb-v0b0l"/><path class="b8jddzv8o"/>`,
		"fallback": "pikaicons:chevron-right-contrast",
	});
}

export default Component;
