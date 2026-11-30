import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bwaen-n8p.css';
import '../../css/n/n2jl7abho.css';
import '../../css/m/m6p5zbc-c.css';
import '../../css/j/jxgns_app.css';
import '../../css/t/to9rd8bqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="bwaen-n8p"/><path class="n2jl7abho"/><path class="m6p5zbc-c"/><path class="jxgns_app"/><path class="to9rd8bqg"/></g>`,
		"fallback": "kineticons:clipboard-paste",
	});
}

export default Component;
