import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ig-81m7il.css';
import '../../css/o/oalnwybzg.css';
import '../../css/r/rosx8juuy.css';
import '../../css/u/u5jmkobyp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ig-81m7il"/><path class="oalnwybzg"/><path class="rosx8juuy"/><path clip-rule="evenodd" class="u5jmkobyp"/>`,
		"fallback": "pikaicons:coffee-cup-01-solid",
	});
}

export default Component;
