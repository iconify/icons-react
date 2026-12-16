import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/x/x4ih0qmms.css';
import '../../css/d/dm7bcgdms.css';
import '../../css/w/w1dn5tbhw.css';
import '../../css/l/ltdnxdbjy.css';
import '../../css/s/sw2owycdq.css';
import '../../css/s/s0uyn-7lz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="x4ih0qmms"/><path class="dm7bcgdms wm-shine"/><path class="w1dn5tbhw wm-k"/><path class="ltdnxdbjy wm-a"/><path class="sw2owycdq wm-s"/><path class="s0uyn-7lz wm-deco"/></g>`,
		"fallback": "withicons-kawaii:package-check",
	});
}

export default Component;
