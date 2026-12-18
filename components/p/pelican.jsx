import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cv4lcxlzo.css';
import '../../css/u/uu5t1bcui.css';
import '../../css/h/hyig7huip.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cv4lcxlzo"/><path class="uu5t1bcui"/><circle class="hyig7huip"/></g>`,
		"fallback": "nodo:pelican",
	});
}

export default Component;
