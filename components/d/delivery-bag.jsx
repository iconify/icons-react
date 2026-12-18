import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/d207so45a.css';
import '../../css/o/oott5ibwn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="d207so45a"/><line x1="4" x2="20" y1="12.5" y2="12.5"/><line x1="10" x2="14" y1="16.75" y2="16.75"/><path class="oott5ibwn"/></g>`,
		"fallback": "nodo:delivery-bag",
	});
}

export default Component;
