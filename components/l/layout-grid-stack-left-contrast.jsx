import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zr9vd4-ii.css';
import '../../css/c/ckrd42byw.css';
import '../../css/x/xm113rw8d.css';
import '../../css/l/lylr-60ml.css';
import '../../css/q/qeiffabvh.css';
import '../../css/y/y5naibc1t.css';
import '../../css/g/g1ijanbkk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="zr9vd4-ii"><path class="ckrd42byw"/><path class="xm113rw8d"/><path class="lylr-60ml"/></g><path class="qeiffabvh"/><path class="y5naibc1t"/><path class="g1ijanbkk"/>`,
		"fallback": "pikaicons:layout-grid-stack-left-contrast",
	});
}

export default Component;
