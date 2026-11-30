import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/j/j205lkb_d.css';
import '../../css/p/pikiv0bng.css';
import '../../css/b/b74iemb1y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="j205lkb_d"/><path class="pikiv0bng"/><path class="b74iemb1y"/></g>`,
		"fallback": "kineticons:square-stack-duotone",
	});
}

export default Component;
