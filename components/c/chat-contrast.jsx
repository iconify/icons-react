import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/k_rs88b6d.css';
import '../../css/k/krf922bnc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="k_rs88b6d"/><path class="krf922bnc"/>`,
		"fallback": "pikaicons:chat-contrast",
	});
}

export default Component;
