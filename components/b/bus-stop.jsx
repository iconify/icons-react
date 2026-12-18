import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c0pveubrp.css';
import '../../css/j/jmgkb8bec.css';
import '../../css/x/xb6oy6tme.css';
import '../../css/c/c-nbj2b1l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="c0pveubrp"/><line x1="6" x2="6" y1="9.5" y2="21"/><rect class="jmgkb8bec"/><line x1="11.5" x2="21" y1="11.25" y2="11.25"/><circle class="xb6oy6tme"/><circle class="c-nbj2b1l"/><line x1="13.75" x2="13.75" y1="18.5" y2="20.5"/><line x1="18.75" x2="18.75" y1="18.5" y2="20.5"/></g>`,
		"fallback": "nodo:bus-stop",
	});
}

export default Component;
