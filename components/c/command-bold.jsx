import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/s1ybkfb5p.css';
import '../../css/z/z8jy6yjjg.css';
import '../../css/z/zzzptnb8s.css';
import '../../css/i/is5ov4bzz.css';
import '../../css/l/l5avwgb3g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="s1ybkfb5p"/><path class="z8jy6yjjg"/><path class="zzzptnb8s"/><path class="is5ov4bzz"/><path class="l5avwgb3g"/></g>`,
		"fallback": "fmicon:command-bold",
	});
}

export default Component;
