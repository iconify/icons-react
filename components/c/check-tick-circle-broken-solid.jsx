import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rwfuhqbwn.css';
import '../../css/v/vlrowcc1f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rwfuhqbwn"/><path class="vlrowcc1f"/>`,
		"fallback": "pikaicons:check-tick-circle-broken-solid",
	});
}

export default Component;
