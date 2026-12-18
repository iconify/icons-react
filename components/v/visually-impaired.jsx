import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/eoenbp1iq.css';
import '../../css/j/jwnmk421c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="eoenbp1iq"/><line x1="9.75" x2="9.25" y1="9.25" y2="14.75"/><path class="jwnmk421c"/><line x1="13.5" x2="18.5" y1="13.25" y2="21"/></g>`,
		"fallback": "nodo:visually-impaired",
	});
}

export default Component;
