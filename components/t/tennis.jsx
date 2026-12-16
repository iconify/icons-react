import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/p/p8kx0lf9m.css';
import '../../css/a/a05lqgf3b.css';
import '../../css/a/ac9sdvb7u.css';
import '../../css/y/y0zgal99d.css';
import '../../css/h/hi5_brkvb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="p8kx0lf9m wm-shadow"/><path class="a05lqgf3b wm-shadow"/><path class="ac9sdvb7u"/><path class="y0zgal99d"/><path class="hi5_brkvb"/></g>`,
		"fallback": "withicons-brutal:tennis",
	});
}

export default Component;
