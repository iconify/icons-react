import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rnxwcdbzc.css';
import '../../css/y/yjqlu-bfo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rnxwcdbzc"/><path class="yjqlu-bfo"/></g>`,
		"fallback": "nodo:speed-bump",
	});
}

export default Component;
