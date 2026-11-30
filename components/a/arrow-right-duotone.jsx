import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qw6e6ib0y.css';
import '../../css/m/mo0zoenwe.css';
import '../../css/u/u6ihbtsvt.css';
import '../../css/b/bh4ej1bsv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="qw6e6ib0y"/><path class="mo0zoenwe"/><path class="u6ihbtsvt"/><path class="bh4ej1bsv"/></g>`,
		"fallback": "kineticons:arrow-right-duotone",
	});
}

export default Component;
