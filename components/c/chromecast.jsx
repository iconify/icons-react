import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tmv15uo5k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tmv15uo5k"/>`,
		"fallback": "cbi:chromecast",
	});
}

export default Component;
