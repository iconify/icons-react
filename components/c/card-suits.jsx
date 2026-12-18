import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hxfo5v4iw.css';
import '../../css/n/nqfk5pjdz.css';
import '../../css/x/xfuncqbbl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hxfo5v4iw"/><path class="nqfk5pjdz"/><path class="xfuncqbbl"/></g>`,
		"fallback": "nodo:card-suits",
	});
}

export default Component;
