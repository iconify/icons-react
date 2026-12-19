import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/h/h0dlb6dua.css';
import '../../css/e/eox4stbrp.css';
import '../../css/t/tcjhle-hi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="h0dlb6dua"/><path class="eox4stbrp"/><path class="tcjhle-hi"/></g>`,
		"fallback": "fmicon:grid-3-outline",
	});
}

export default Component;
