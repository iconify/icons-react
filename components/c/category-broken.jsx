import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/m/m9gg_0b9i.css';
import '../../css/u/u0jsczbdg.css';
import '../../css/x/xtrau3bem.css';
import '../../css/y/y6z9hfeyo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="m9gg_0b9i"/><path class="u0jsczbdg"/><path class="xtrau3bem"/><path class="y6z9hfeyo"/></g>`,
		"fallback": "fmicon:category-broken",
	});
}

export default Component;
