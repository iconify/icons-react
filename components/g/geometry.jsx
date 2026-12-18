import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wutr2d8zx.css';
import '../../css/e/euy4dlb2u.css';
import '../../css/z/z9l0qbgpj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wutr2d8zx"/><circle class="euy4dlb2u"/><rect class="z9l0qbgpj"/></g>`,
		"fallback": "nodo:geometry",
	});
}

export default Component;
