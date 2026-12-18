import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/v-ism6bsv.css';
import '../../css/h/hpb9i6b2v.css';
import '../../css/f/fn16bcc-q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="v-ism6bsv"/><line x1="7.75" x2="6.75" y1="8" y2="8"/><line x1="8.99" x2="8.29" y1="4.99" y2="4.29"/><line x1="12" x2="12" y1="3.75" y2="2.75"/><line x1="15.01" x2="15.71" y1="4.99" y2="4.29"/><line x1="16.25" x2="17.25" y1="8" y2="8"/><rect class="hpb9i6b2v"/><path class="fn16bcc-q"/></g>`,
		"fallback": "nodo:drought",
	});
}

export default Component;
