import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k7s3gkqfe.css';
import '../../css/c/cbthhphrh.css';
import '../../css/l/lt8-odbgm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="k7s3gkqfe"/><rect class="cbthhphrh"/><path class="lt8-odbgm"/><line x1="6.75" x2="17.25" y1="12.25" y2="12.25"/><line x1="7.25" x2="16.75" y1="16.5" y2="16.5"/></g>`,
		"fallback": "nodo:coffee-takeaway",
	});
}

export default Component;
