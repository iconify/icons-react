import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jouqgratb.css';
import '../../css/u/ukvmc8bfw.css';
import '../../css/n/nk6tn3bmk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="jouqgratb"/><circle class="ukvmc8bfw"/><circle class="nk6tn3bmk"/></g>`,
		"fallback": "nodo:speaker",
	});
}

export default Component;
