import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/ob79i14fj.css';
import '../../css/f/fv__c-z_n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ob79i14fj"/><path class="fv__c-z_n"/><line x1="11.5" x2="11.5" y1="5.25" y2="7"/></g>`,
		"fallback": "nodo:cap",
	});
}

export default Component;
