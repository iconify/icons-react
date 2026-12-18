import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xdn163b6f.css';
import '../../css/v/vdcx50lsv.css';
import '../../css/f/fzat2fbrb.css';
import '../../css/m/mry8a9dwc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xdn163b6f"/><circle class="vdcx50lsv"/><circle class="fzat2fbrb"/><path class="mry8a9dwc"/></g>`,
		"fallback": "nodo:reactions",
	});
}

export default Component;
