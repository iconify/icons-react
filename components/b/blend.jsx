import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/e9il2vb2i.css';
import '../../css/j/jfe-3hb2b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="e9il2vb2i"/><path class="jfe-3hb2b"/></g>`,
		"fallback": "fmicon:blend",
	});
}

export default Component;
