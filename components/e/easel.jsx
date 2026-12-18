import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yqftlwbbo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="yqftlwbbo"/><line x1="12" x2="12" y1="2.75" y2="5.5"/><line x1="3.5" x2="20.5" y1="15.5" y2="15.5"/><line x1="7.5" x2="5.5" y1="15.5" y2="21"/><line x1="16.5" x2="18.5" y1="15.5" y2="21"/><line x1="12" x2="12" y1="15.5" y2="19.5"/></g>`,
		"fallback": "nodo:easel",
	});
}

export default Component;
