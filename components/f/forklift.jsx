import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/w/w_xgxkb2m.css';
import '../../css/f/f0-_1hb2u.css';
import '../../css/k/kcombzblw.css';
import '../../css/r/rfrpzgbfj.css';
import '../../css/b/b9cf-1bua.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="w_xgxkb2m wm-k"/><path class="f0-_1hb2u wm-a"/><path class="kcombzblw wm-k"/><path class="rfrpzgbfj"/><path class="b9cf-1bua"/></g>`,
		"fallback": "withicons-bauhaus:forklift",
	});
}

export default Component;
