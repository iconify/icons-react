import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u47ypublx.css';
import '../../css/d/dglrjbgov.css';
import '../../css/q/qufcbofca.css';
import '../../css/n/nkezte_vn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="u47ypublx"/><circle class="dglrjbgov"/><path class="qufcbofca"/><line x1="15" x2="17.75" y1="4.25" y2="18.25"/><rect class="nkezte_vn"/></g>`,
		"fallback": "nodo:vacuum-cleaner",
	});
}

export default Component;
