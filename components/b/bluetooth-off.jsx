import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/o/ofdkf0hgr.css';
import '../../css/t/tdhdby2ni.css';
import '../../css/n/nxxpsub0e.css';
import '../../css/k/klzcy0ogc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="ofdkf0hgr"/><path class="tdhdby2ni wm-k"/><path class="nxxpsub0e wm-s"/><path class="klzcy0ogc wm-deco"/></g>`,
		"fallback": "withicons-kawaii:bluetooth-off",
	});
}

export default Component;
