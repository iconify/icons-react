import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/o/ouv0tnbqs.css';
import '../../css/n/n1_jkso4r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="ouv0tnbqs"/><path class="n1_jkso4r"/></g>`,
		"fallback": "fmicon:ontology-ont",
	});
}

export default Component;
