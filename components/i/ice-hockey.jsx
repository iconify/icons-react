import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t41i-sbwx.css';
import '../../css/a/a9ovoybda.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="t41i-sbwx"/><rect class="a9ovoybda"/></g>`,
		"fallback": "nodo:ice-hockey",
	});
}

export default Component;
