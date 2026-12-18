import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f5gsa4uzc.css';
import '../../css/i/iiprqwbhg.css';
import '../../css/r/rr9a_l9dp.css';
import '../../css/q/q3xlxvuol.css';
import '../../css/t/tbh0ufgaj.css';
import '../../css/v/vh2djnbkq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f5gsa4uzc"/><path class="iiprqwbhg"/><path class="rr9a_l9dp"/><path class="q3xlxvuol"/><path class="tbh0ufgaj"/><path class="vh2djnbkq"/>`,
		"fallback": "pikaicons:dribbble-solid",
	});
}

export default Component;
