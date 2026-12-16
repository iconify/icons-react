import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/aetoleqmx.css';
import '../../css/c/cqqm59blc.css';
import '../../css/t/txea8vm5y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="aetoleqmx"/><path class="cqqm59blc"/><path class="txea8vm5y"/></g>`,
		"fallback": "withicons:candy-bucket",
	});
}

export default Component;
