import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/s4hq-9b0c.css';
import '../../css/u/uaz4ezpye.css';
import '../../css/l/lblxk3kne.css';
import '../../css/h/h5carrilg.css';
import '../../css/e/eu5ux_b6h.css';
import '../../css/t/t330cabtp.css';
import '../../css/y/yqh890bbn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="s4hq-9b0c"/><path class="uaz4ezpye"/><path class="lblxk3kne"/><path class="h5carrilg"/><path class="eu5ux_b6h"/><path class="t330cabtp"/><path class="yqh890bbn"/></g>`,
		"fallback": "fmicon:empty-wallet-add-twotone",
	});
}

export default Component;
