import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/w1gmjzm0t.css';
import '../../css/l/lp076tb3c.css';
import '../../css/r/rxjk_lb8b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="w1gmjzm0t"/><path class="lp076tb3c"/><path class="rxjk_lb8b"/></g>`,
		"fallback": "kubai-line:wine",
	});
}

export default Component;
