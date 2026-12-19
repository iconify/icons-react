import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/a34xjux5s.css';
import '../../css/v/vpt20uzsm.css';
import '../../css/r/renigfb3f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="a34xjux5s"/><path class="vpt20uzsm"/><path class="renigfb3f"/></g>`,
		"fallback": "fmicon:tag-user-bulk",
	});
}

export default Component;
