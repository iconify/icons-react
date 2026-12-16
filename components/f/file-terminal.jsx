import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/y---k7h5m.css';
import '../../css/f/fwv36mqig.css';
import '../../css/j/jllp2s9av.css';
import '../../css/q/qew8s0bqt.css';
import '../../css/u/uk-4pezno.css';
import '../../css/v/vk1pdnlat.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="wm-k y---k7h5m"/><path class="fwv36mqig wm-deco"/><path class="jllp2s9av wm-k"/><path class="qew8s0bqt wm-k"/><path class="uk-4pezno wm-shadow"/><path class="vk1pdnlat wm-shine"/></g>`,
		"fallback": "withicons-valentine:file-terminal",
	});
}

export default Component;
