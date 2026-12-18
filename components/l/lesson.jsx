import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lrwj3hbyy.css';
import '../../css/o/otl60ic-p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="lrwj3hbyy"/><path class="otl60ic-p"/><line x1="3" x2="17" y1="17" y2="17"/><line x1="3" x2="11" y1="20.5" y2="20.5"/></g>`,
		"fallback": "nodo:lesson",
	});
}

export default Component;
