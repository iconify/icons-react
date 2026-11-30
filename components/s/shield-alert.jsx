import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/i/i26qmccye.css';
import '../../css/k/kxcc1646t.css';
import '../../css/m/mq__8_tnt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="i26qmccye"/><path class="kxcc1646t"/><path class="mq__8_tnt"/></g>`,
		"fallback": "kubai-line:shield-alert",
	});
}

export default Component;
