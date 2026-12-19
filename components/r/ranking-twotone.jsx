import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/ny4ybqbzc.css';
import '../../css/l/lb33meb7q.css';
import '../../css/a/ahoy17bma.css';
import '../../css/s/s7u_8bx6d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ny4ybqbzc"/><path class="lb33meb7q"/><path class="ahoy17bma"/><path class="s7u_8bx6d"/></g>`,
		"fallback": "fmicon:ranking-twotone",
	});
}

export default Component;
