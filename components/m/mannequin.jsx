import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/axu48qw8l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="axu48qw8l"/><line x1="12" x2="12" y1="17" y2="20.75"/><line x1="8.5" x2="15.5" y1="20.75" y2="20.75"/></g>`,
		"fallback": "nodo:mannequin",
	});
}

export default Component;
