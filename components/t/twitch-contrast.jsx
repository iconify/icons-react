import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/czrmo5bbe.css';
import '../../css/m/mbypo5bdf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="czrmo5bbe"/><path class="mbypo5bdf"/>`,
		"fallback": "pikaicons:twitch-contrast",
	});
}

export default Component;
