import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z-a86b9uj.css';
import '../../css/x/xm113rw8d.css';
import '../../css/l/lylr-60ml.css';
import '../../css/q/qeiffabvh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="z-a86b9uj"><path class="xm113rw8d"/><path class="lylr-60ml"/></g><path class="qeiffabvh"/>`,
		"fallback": "pikaicons:layout-grid-stack-left-duo-stroke",
	});
}

export default Component;
