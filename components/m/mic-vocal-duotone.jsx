import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/h/h2kxg6bol.css';
import '../../css/t/t9rglm8cj.css';
import '../../css/m/msugu3b0q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="h2kxg6bol"/><path class="t9rglm8cj"/><path class="msugu3b0q"/></g>`,
		"fallback": "kineticons:mic-vocal-duotone",
	});
}

export default Component;
