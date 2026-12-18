import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l3pkqlbtc.css';
import '../../css/f/f62w_dbds.css';
import '../../css/u/ui56xqgkr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="l3pkqlbtc"/><path class="f62w_dbds"/><path class="ui56xqgkr"/></g>`,
		"fallback": "biskit:wallet-crypto",
	});
}

export default Component;
