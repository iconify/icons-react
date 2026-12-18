import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sod_fohcf.css';
import '../../css/m/m2femvbve.css';
import '../../css/k/k5cuun4bu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="sod_fohcf"/><circle class="m2femvbve"/><circle class="k5cuun4bu"/></g>`,
		"fallback": "nodo:tumble-dry",
	});
}

export default Component;
