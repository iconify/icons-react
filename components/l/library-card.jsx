import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lqlx9abjh.css';
import '../../css/f/fto9egbym.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="lqlx9abjh"/><path class="fto9egbym"/><line x1="8.5" x2="8.5" y1="10.25" y2="15.65"/><line x1="14.5" x2="18.5" y1="10" y2="10"/><line x1="14.5" x2="17" y1="13.5" y2="13.5"/></g>`,
		"fallback": "nodo:library-card",
	});
}

export default Component;
