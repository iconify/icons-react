import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zv0jcqhnw.css';
import '../../css/u/uu1rh8-1e.css';
import '../../css/b/bpub_1tec.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="zv0jcqhnw"/><path class="uu1rh8-1e"/><path class="bpub_1tec"/></g>`,
		"fallback": "nodo:pregnancy",
	});
}

export default Component;
