import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hcef16ban.css';
import '../../css/v/vnkw86bka.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hcef16ban"/><path class="vnkw86bka"/>`,
		"fallback": "pikaicons:keyboard-wireless-contrast",
	});
}

export default Component;
