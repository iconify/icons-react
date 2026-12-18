import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l7_awsbok.css';
import '../../css/c/comjhipbu.css';
import '../../css/k/k5cuun4bu.css';
import '../../css/q/q1hge8_pg.css';
import '../../css/c/cy6q_pbnj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="l7_awsbok"/><path class="comjhipbu"/><circle class="k5cuun4bu"/><path class="q1hge8_pg"/><circle class="cy6q_pbnj"/></g>`,
		"fallback": "nodo:breadcrumb",
	});
}

export default Component;
