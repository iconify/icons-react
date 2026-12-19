import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/nio-0lx6n.css';
import '../../css/z/z8dqjgb2n.css';
import '../../css/s/s1nj0jb4w.css';
import '../../css/y/yjpa6suoo.css';
import '../../css/i/i58vyeb_g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="nio-0lx6n"/><path class="z8dqjgb2n"/><path class="s1nj0jb4w"/><path class="yjpa6suoo"/><path class="i58vyeb_g"/></g>`,
		"fallback": "fmicon:volume-slash-bulk",
	});
}

export default Component;
