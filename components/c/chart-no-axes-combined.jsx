import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/a/a6wc8ibbe.css';
import '../../css/a/alfjucc3d.css';
import '../../css/b/ba31vzb8u.css';
import '../../css/u/ubp1tg6lb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="a6wc8ibbe"/><path class="alfjucc3d"/><path class="ba31vzb8u"/><path class="ubp1tg6lb"/></g>`,
		"fallback": "matita:chart-no-axes-combined",
	});
}

export default Component;
