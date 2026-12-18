import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u22tajpeb.css';
import '../../css/n/nyk14ybcw.css';
import '../../css/g/gris14b9v.css';
import '../../css/n/nb3v-3byy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="u22tajpeb"/><path class="nyk14ybcw"/><circle class="gris14b9v"/><path class="nb3v-3byy"/></g>`,
		"fallback": "nodo:jack-in-the-box",
	});
}

export default Component;
