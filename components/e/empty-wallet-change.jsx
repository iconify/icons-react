import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qjnjb8adw.css';
import '../../css/y/yx-xidzaz.css';
import '../../css/m/m6ci-bbii.css';
import '../../css/v/vg9otabsr.css';
import '../../css/p/p0icuibvk.css';
import '../../css/p/psclaqtgy.css';
import '../../css/f/f27cyyeyq.css';
import '../../css/s/se15j1p1n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qjnjb8adw"/><path class="yx-xidzaz"/><path class="m6ci-bbii"/><path class="vg9otabsr"/><path class="p0icuibvk"/><path class="psclaqtgy"/><path class="f27cyyeyq"/><path class="se15j1p1n"/></g>`,
		"fallback": "fmicon:empty-wallet-change",
	});
}

export default Component;
