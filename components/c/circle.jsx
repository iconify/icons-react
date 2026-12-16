import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/exwrc0-ch.css';
import '../../css/m/m_a18sbus.css';
import '../../css/b/bnlhw8pzs.css';
import '../../css/e/er3xk56ah.css';
import '../../css/s/sg34o9b3y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="exwrc0-ch"><path class="m_a18sbus wm-shadow"/><path class="bnlhw8pzs wm-shadow"/><path class="er3xk56ah wm-shadow"/><path class="sg34o9b3y wm-k"/></g>`,
		"fallback": "withicons-brutal:circle",
	});
}

export default Component;
