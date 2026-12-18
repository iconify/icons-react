import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/p4zfrxb-a.css';
import '../../css/t/tqx50wilt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="p4zfrxb-a"/><path class="tqx50wilt"/></g>`,
		"fallback": "nodo:nebulizer",
	});
}

export default Component;
