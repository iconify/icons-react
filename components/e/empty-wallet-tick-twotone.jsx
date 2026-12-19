import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/w5vdfzkks.css';
import '../../css/u/uaz4ezpye.css';
import '../../css/l/lblxk3kne.css';
import '../../css/h/h5carrilg.css';
import '../../css/e/eu5ux_b6h.css';
import '../../css/x/xva1i2bwr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="w5vdfzkks"/><path class="uaz4ezpye"/><path class="lblxk3kne"/><path class="h5carrilg"/><path class="eu5ux_b6h"/><path class="xva1i2bwr"/></g>`,
		"fallback": "fmicon:empty-wallet-tick-twotone",
	});
}

export default Component;
