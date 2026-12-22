import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/s/s7sannb6v.css';
import '../../css/l/lduru1b9y.css';
import '../../css/e/eqbdsd7vq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="s7sannb6v"/><path class="lduru1b9y"/><path class="eqbdsd7vq"/></g>`,
		"fallback": "matita:text-cursor",
	});
}

export default Component;
