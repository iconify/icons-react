import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/a7q8jib6e.css';
import '../../css/p/pbbx5zjxk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="a7q8jib6e"/><path class="pbbx5zjxk"/></g>`,
		"fallback": "nodo:person-cheering",
	});
}

export default Component;
