import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/ie6h12lek.css';
import '../../css/t/tsomgudaw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="ie6h12lek"/><rect class="tsomgudaw"/></g>`,
		"fallback": "nodo:split-view",
	});
}

export default Component;
