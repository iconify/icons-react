import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/adnlp8-cy.css';
import '../../css/g/ghcgxl93r.css';
import '../../css/u/umzom8b6d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="adnlp8-cy"/><rect class="ghcgxl93r"/><line x1="8.5" x2="15.5" y1="17.5" y2="17.5"/><path class="umzom8b6d"/></g>`,
		"fallback": "nodo:label-printer",
	});
}

export default Component;
