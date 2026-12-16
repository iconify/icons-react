import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ilrq7v6ly.css';
import '../../css/k/kcfrnpbpm.css';
import '../../css/n/nuc9vmbin.css';
import '../../css/x/xmv4qcbvz.css';
import '../../css/e/ecb9y1cuf.css';
import '../../css/d/dw-2zff9m.css';
import '../../css/y/ygb0zjbpz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ilrq7v6ly wm-shadow"/><path class="kcfrnpbpm wm-k"/><path class="nuc9vmbin wm-k"/><path class="wm-a xmv4qcbvz"/><path class="ecb9y1cuf wm-a"/><path class="dw-2zff9m wm-a"/><path class="wm-a ygb0zjbpz"/>`,
		"fallback": "withicons-pastel:lasso",
	});
}

export default Component;
