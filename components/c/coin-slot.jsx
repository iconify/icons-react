import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bzf7pkbkv.css';
import '../../css/l/l-mfh3bmd.css';
import '../../css/g/gnz711b4w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="bzf7pkbkv"/><path class="l-mfh3bmd"/><path class="gnz711b4w"/></g>`,
		"fallback": "nodo:coin-slot",
	});
}

export default Component;
