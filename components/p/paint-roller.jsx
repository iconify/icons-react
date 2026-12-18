import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jk1fcnbdj.css';
import '../../css/a/a10g3w2ja.css';
import '../../css/e/es_pxretz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jk1fcnbdj"/><path class="a10g3w2ja"/><path class="es_pxretz"/></g>`,
		"fallback": "biskit:paint-roller",
	});
}

export default Component;
