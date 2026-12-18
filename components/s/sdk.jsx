import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/ml0u4gb2q.css';
import '../../css/f/fkn1lkumi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="ml0u4gb2q"/><path class="fkn1lkumi"/></g>`,
		"fallback": "nodo:sdk",
	});
}

export default Component;
