import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/l6o-f44gv.css';
import '../../css/j/jad-tgq8k.css';
import '../../css/h/h1fkribzf.css';
import '../../css/x/x26a8iq1c.css';
import '../../css/b/b6wo4xk7b.css';
import '../../css/t/tvv5m9oug.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="l6o-f44gv"/><path class="jad-tgq8k"/><path class="h1fkribzf"/><path class="x26a8iq1c"/><path class="b6wo4xk7b"/><path class="tvv5m9oug"/></g>`,
		"fallback": "kineticons:bath-filled",
	});
}

export default Component;
