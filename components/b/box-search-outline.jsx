import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/g666kw52r.css';
import '../../css/m/mpq9yab4s.css';
import '../../css/q/qfmg7ebea.css';
import '../../css/k/kaa74fbgu.css';
import '../../css/p/pdal9hbca.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="g666kw52r"/><path class="mpq9yab4s"/><path class="qfmg7ebea"/><path class="kaa74fbgu"/><path class="pdal9hbca"/></g>`,
		"fallback": "fmicon:box-search-outline",
	});
}

export default Component;
