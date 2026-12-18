import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tyrrkob4j.css';
import '../../css/i/iqicbsbnd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="tyrrkob4j"/><line x1="2.5" x2="21.5" y1="19" y2="19"/><path class="iqicbsbnd"/></g>`,
		"fallback": "nodo:trusted-device",
	});
}

export default Component;
