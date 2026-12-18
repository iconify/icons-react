import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mpzpnac8w.css';
import '../../css/v/v4_4ejbas.css';
import '../../css/a/asay9zqnd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mpzpnac8w"/><path class="v4_4ejbas"/><path class="asay9zqnd"/></g>`,
		"fallback": "biskit:arrow-bar-left",
	});
}

export default Component;
