import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c7u65gb0j.css';
import '../../css/l/ldkzajbpm.css';
import '../../css/m/mayp83k8i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="c7u65gb0j"/><path class="ldkzajbpm"/><line x1="9" x2="15" y1="10" y2="10"/><path class="mayp83k8i"/></g>`,
		"fallback": "nodo:modal-question",
	});
}

export default Component;
