import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/cogcpeubz.css';
import '../../css/z/zm9cynbjo.css';
import '../../css/w/wu65xvbhm.css';
import '../../css/a/a6n5bccha.css';
import '../../css/q/qeb0icuyk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="cogcpeubz"/><path class="zm9cynbjo"/><path class="wu65xvbhm"/><path class="a6n5bccha"/><path class="qeb0icuyk"/></g>`,
		"fallback": "kubai-line:shopping-cart-ai",
	});
}

export default Component;
