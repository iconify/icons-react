import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zeo489fwr.css';
import '../../css/r/r5w3n2b9g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="zeo489fwr"/><path class="r5w3n2b9g"/></g>`,
		"fallback": "nodo:glue-gun",
	});
}

export default Component;
