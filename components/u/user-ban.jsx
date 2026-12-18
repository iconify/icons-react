import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y-aluxb2e.css';
import '../../css/d/de2qrel7t.css';
import '../../css/g/g1xs8kbxi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="y-aluxb2e"/><path class="de2qrel7t"/><circle class="g1xs8kbxi"/><line x1="14.6" x2="19.9" y1="14.6" y2="19.9"/></g>`,
		"fallback": "nodo:user-ban",
	});
}

export default Component;
