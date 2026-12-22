import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/e/eam2pacvw.css';
import '../../css/f/fz50bqdnw.css';
import '../../css/s/sdv00dvxd.css';
import '../../css/r/r8n0kub7r.css';
import '../../css/r/r9u985f7d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="eam2pacvw"/><path class="fz50bqdnw"/><path class="sdv00dvxd"/><path class="r8n0kub7r"/><path class="r9u985f7d"/></g>`,
		"fallback": "matita:mail-search",
	});
}

export default Component;
