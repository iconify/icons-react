import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zg0w87blo.css';
import '../../css/x/x_7nm5g7f.css';
import '../../css/v/vk9v1934g.css';
import '../../css/a/aixssybsy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="zg0w87blo"/><path class="x_7nm5g7f"/><path class="vk9v1934g"/><path class="aixssybsy"/></g>`,
		"fallback": "fmicon:chart-3-bold",
	});
}

export default Component;
