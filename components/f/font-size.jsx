import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gaa_zlb8f.css';
import '../../css/x/xwzpbsg1c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gaa_zlb8f"/><line x1="8.5" x2="8.5" y1="4.5" y2="19.5"/><path class="xwzpbsg1c"/><line x1="17.5" x2="17.5" y1="10.5" y2="19.5"/></g>`,
		"fallback": "nodo:font-size",
	});
}

export default Component;
