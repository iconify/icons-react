import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n7ty4jysx.css';
import '../../css/v/vlhe8ibbl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="n7ty4jysx"/><path class="vlhe8ibbl"/></g>`,
		"fallback": "nodo:terminal-play",
	});
}

export default Component;
