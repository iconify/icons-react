import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/a/a4rtf3bmo.css';
import '../../css/o/ogahqnwjw.css';
import '../../css/o/og5_9h0jm.css';
import '../../css/q/qr4t7kboo.css';
import '../../css/i/io-l5yb_y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="a4rtf3bmo"/><path class="ogahqnwjw"/><path class="og5_9h0jm"/><path class="qr4t7kboo"/><path class="io-l5yb_y"/></g>`,
		"fallback": "kineticons:flower-2-duotone",
	});
}

export default Component;
