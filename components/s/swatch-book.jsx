import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/zvkl21bth.css';
import '../../css/k/kvewscchp.css';
import '../../css/h/hoydmxz6j.css';
import '../../css/j/jwr4c-b-c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="zvkl21bth"/><path class="kvewscchp"/><path class="hoydmxz6j"/><path class="jwr4c-b-c"/></g>`,
		"fallback": "kubai-line:swatch-book",
	});
}

export default Component;
