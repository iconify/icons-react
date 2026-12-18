import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/q2iw9zbiv.css';
import '../../css/a/advs39hvw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="q2iw9zbiv"/><path class="advs39hvw"/></g>`,
		"fallback": "nodo:smart-speaker",
	});
}

export default Component;
