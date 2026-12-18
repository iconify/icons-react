import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fq357qdej.css';
import '../../css/w/w_sufdbzy.css';
import '../../css/s/stz2ey6cy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fq357qdej"/><circle class="w_sufdbzy"/><circle class="stz2ey6cy"/></g>`,
		"fallback": "nodo:whistle",
	});
}

export default Component;
