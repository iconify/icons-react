import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n2f3htb5x.css';
import '../../css/e/enp-co3rd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="n2f3htb5x"/><path class="enp-co3rd"/>`,
		"fallback": "pikaicons:discord-contrast",
	});
}

export default Component;
