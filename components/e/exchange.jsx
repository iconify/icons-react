import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/ar7y4mr-t.css';
import '../../css/x/xcgdk77gf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="4" x2="19.5" y1="8" y2="8"/><path class="ar7y4mr-t"/><line x1="20" x2="4.5" y1="16" y2="16"/><path class="xcgdk77gf"/></g>`,
		"fallback": "nodo:exchange",
	});
}

export default Component;
