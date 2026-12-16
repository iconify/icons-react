import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/a/asqlutt7r.css';
import '../../css/o/o64btok0a.css';
import '../../css/a/ad9gjac4j.css';
import '../../css/q/qdx8teblq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="asqlutt7r"/><path class="o64btok0a wm-shine"/><path class="ad9gjac4j wm-k"/><path class="qdx8teblq wm-a"/></g>`,
		"fallback": "withicons-kawaii:basketball",
	});
}

export default Component;
