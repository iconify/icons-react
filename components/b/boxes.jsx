import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/a/ag4w02_mv.css';
import '../../css/o/og1zlvtrn.css';
import '../../css/b/bh60y9b8n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="ag4w02_mv"/><path class="og1zlvtrn"/><path class="bh60y9b8n"/></g>`,
		"fallback": "matita:boxes",
	});
}

export default Component;
