import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vnv13ie2e.css';
import '../../css/y/yw4k30waf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vnv13ie2e"/><path class="yw4k30waf"/>`,
		"fallback": "pikaicons:file-contrast",
	});
}

export default Component;
