import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jrfkm2bkq.css';
import '../../css/a/ag8uap5tl.css';
import '../../css/y/yxirdcc0z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jrfkm2bkq"/><path class="ag8uap5tl"/><circle class="yxirdcc0z"/><line x1="8.5" x2="8.5" y1="10.75" y2="12.25"/><line x1="11.75" x2="13.25" y1="15.5" y2="15.5"/><line x1="6.5" x2="5.75" y1="17.5" y2="18.25"/></g>`,
		"fallback": "nodo:model-3d",
	});
}

export default Component;
