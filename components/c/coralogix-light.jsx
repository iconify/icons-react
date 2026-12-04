import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/isxw74bty.css';
import '../../css/v/v8yi4lbln.css';
import '../../css/c/cnd8rjbup.css';

const viewBox = {"width":162.4,"height":162.8,"left":-272.6,"top":-91.2};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="isxw74bty"><path class="v8yi4lbln"/><path class="cnd8rjbup"/></g>`,
		"fallback": "thesvg-color:coralogix-light",
	});
}

export default Component;
