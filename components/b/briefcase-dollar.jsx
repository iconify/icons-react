import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nmdsjobas.css';
import '../../css/y/ypbxosbte.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="nmdsjobas"/><path class="ypbxosbte"/></g>`,
		"fallback": "nodo:briefcase-dollar",
	});
}

export default Component;
