import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xcb7lyagm.css';
import '../../css/y/y-8vchkvu.css';
import '../../css/g/gggs9db-d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xcb7lyagm"/><line x1="12" x2="12" y1="13.5" y2="15.5"/><rect class="y-8vchkvu"/><path class="gggs9db-d"/></g>`,
		"fallback": "nodo:carrier-pigeon",
	});
}

export default Component;
