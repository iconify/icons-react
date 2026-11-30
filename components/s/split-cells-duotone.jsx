import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/p/pknklcb3b.css';
import '../../css/y/yngda3bvc.css';
import '../../css/j/j835zw5-z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="pknklcb3b"/><path class="yngda3bvc"/><path class="j835zw5-z"/><path class="irrffbcbq"/></g>`,
		"fallback": "kineticons:split-cells-duotone",
	});
}

export default Component;
