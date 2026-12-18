import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nz6-78yqq.css';
import '../../css/a/a_udixb8e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="nz6-78yqq"/><line x1="5" x2="19" y1="16.5" y2="16.5"/><path class="a_udixb8e"/></g>`,
		"fallback": "nodo:workbench",
	});
}

export default Component;
