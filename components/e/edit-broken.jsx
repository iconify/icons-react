import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tgkxdp29t.css';
import '../../css/m/mtotobtmq.css';
import '../../css/q/qyp8l-bip.css';
import '../../css/c/c5k3abslx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tgkxdp29t"/><path class="mtotobtmq"/><path class="qyp8l-bip"/><path class="c5k3abslx"/></g>`,
		"fallback": "fmicon:edit-broken",
	});
}

export default Component;
