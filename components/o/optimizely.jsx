import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/u/u9hbox-0q.css';
import '../../css/j/ji3j3fb1x.css';

const viewBox = {"width":83,"height":83};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="u9hbox-0q"/><path class="ji3j3fb1x"/></g>`,
		"fallback": "thesvg-color:optimizely",
	});
}

export default Component;
