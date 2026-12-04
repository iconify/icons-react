import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/tke7wccjz.css';
import '../../css/j/jy3fpqbft.css';

const viewBox = {"width":162.4,"height":162.8,"left":-272.6,"top":-91.2};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="tke7wccjz"/><path class="jy3fpqbft"/></g>`,
		"fallback": "thesvg-color:coralogix-dark",
	});
}

export default Component;
