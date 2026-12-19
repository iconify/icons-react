import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fvwudobhf.css';
import '../../css/b/biv86gb5b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fvwudobhf"/><path class="biv86gb5b"/></g>`,
		"fallback": "fmicon:redo-twotone",
	});
}

export default Component;
