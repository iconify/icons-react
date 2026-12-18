import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zt7bnhb7y.css';
import '../../css/y/y59hn0bke.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zt7bnhb7y"/><path class="y59hn0bke"/></g>`,
		"fallback": "nodo:cowboy",
	});
}

export default Component;
