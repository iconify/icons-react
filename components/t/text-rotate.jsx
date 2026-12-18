import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cwerx5e0a.css';
import '../../css/q/qvbyqlb5q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="3.5" x2="13" y1="5.5" y2="5.5"/><line x1="8.25" x2="8.25" y1="5.5" y2="19"/><path class="cwerx5e0a"/><path class="qvbyqlb5q"/></g>`,
		"fallback": "nodo:text-rotate",
	});
}

export default Component;
