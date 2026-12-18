import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n4slcnn4j.css';
import '../../css/x/xxi8w293m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="n4slcnn4j"/><circle class="xxi8w293m"/></g>`,
		"fallback": "nodo:joint",
	});
}

export default Component;
