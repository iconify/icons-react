import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/ffs26fbkv.css';
import '../../css/i/i8wovcdil.css';
import '../../css/g/gl3o38_gx.css';
import '../../css/s/s5eb9p0ha.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ffs26fbkv"/><path class="i8wovcdil"/><path class="gl3o38_gx"/><path class="s5eb9p0ha"/></g>`,
		"fallback": "kineticons:monitor-dot",
	});
}

export default Component;
