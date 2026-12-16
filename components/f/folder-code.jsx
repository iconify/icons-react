import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/i/ig50veboi.css';
import '../../css/c/cdj5e1p9p.css';
import '../../css/j/jkwqvbbbr.css';
import '../../css/n/ns855abbc.css';
import '../../css/q/q8995_brv.css';
import '../../css/k/kw8vpu54t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="ig50veboi wm-shadow"/><path class="cdj5e1p9p"/><path class="jkwqvbbbr"/><path class="ns855abbc"/><path class="q8995_brv"/><path class="kw8vpu54t"/></g>`,
		"fallback": "withicons-retro:folder-code",
	});
}

export default Component;
