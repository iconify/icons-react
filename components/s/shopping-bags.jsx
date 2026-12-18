import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u_4fnibad.css';
import '../../css/a/ale3b2bft.css';
import '../../css/x/xim8qgbua.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u_4fnibad"/><path class="ale3b2bft"/><path class="xim8qgbua"/></g>`,
		"fallback": "nodo:shopping-bags",
	});
}

export default Component;
