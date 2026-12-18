import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lv_zqbctz.css';
import '../../css/j/jk2moeu3j.css';
import '../../css/x/x6wnlybna.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lv_zqbctz"/><circle class="jk2moeu3j"/><circle class="x6wnlybna"/><line x1="8.75" x2="15.25" y1="19" y2="19"/></g>`,
		"fallback": "nodo:curbside-pickup",
	});
}

export default Component;
