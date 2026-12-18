import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jgjjp7t-j.css';
import '../../css/d/dlb7dhfln.css';
import '../../css/m/md_pj7bjy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="jgjjp7t-j"/><circle class="dlb7dhfln"/><path class="md_pj7bjy"/></g>`,
		"fallback": "nodo:user-square",
	});
}

export default Component;
