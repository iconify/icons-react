import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/oaqm0ub5a.css';
import '../../css/n/nb_catcjy.css';
import '../../css/o/ot8yzyb7e.css';
import '../../css/j/jtt8g10_o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="oaqm0ub5a"/><path class="nb_catcjy"/><path class="ot8yzyb7e"/><path class="jtt8g10_o"/></g>`,
		"fallback": "kineticons:book-plus-duotone",
	});
}

export default Component;
