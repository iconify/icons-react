import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/irwxcibjx.css';
import '../../css/s/sld7pybop.css';
import '../../css/l/lblxk3kne.css';
import '../../css/o/o0_jbabtw.css';
import '../../css/m/me-ohrbgi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="irwxcibjx"/><path class="sld7pybop"/><path class="lblxk3kne"/><path class="o0_jbabtw"/><path class="me-ohrbgi"/></g>`,
		"fallback": "fmicon:empty-wallet-remove-bulk",
	});
}

export default Component;
