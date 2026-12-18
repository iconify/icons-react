import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h-f1i3fzp.css';
import '../../css/x/xv_igrbuy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="h-f1i3fzp"/><path class="xv_igrbuy"/>`,
		"fallback": "pikaicons:bot-contrast",
	});
}

export default Component;
