import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/w/wkzamabjy.css';
import '../../css/g/gfu6y5uzc.css';
import '../../css/l/ldnzbwgnc.css';
import '../../css/o/ocwslib9i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="wkzamabjy"/><path class="gfu6y5uzc wm-a"/><path class="ldnzbwgnc wm-k"/><path class="ocwslib9i wm-a"/></g>`,
		"fallback": "withicons:badge-help-sketch",
	});
}

export default Component;
