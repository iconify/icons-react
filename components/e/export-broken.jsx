import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/c/cuppt4bmo.css';
import '../../css/o/ojur59wzu.css';
import '../../css/d/dzvx3lbnr.css';
import '../../css/v/v0ypcofkr.css';
import '../../css/b/b7ez7xb3k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="cuppt4bmo"/><path class="ojur59wzu"/><path class="dzvx3lbnr"/><path class="v0ypcofkr"/><path class="b7ez7xb3k"/></g>`,
		"fallback": "fmicon:export-broken",
	});
}

export default Component;
