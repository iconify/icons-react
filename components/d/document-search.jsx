import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sd7n44oyp.css';
import '../../css/c/ckmyi-b5d.css';
import '../../css/g/g4wzecbuv.css';
import '../../css/k/kcpklsbob.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="sd7n44oyp"/><path class="ckmyi-b5d"/><path class="g4wzecbuv"/><path class="kcpklsbob"/></g>`,
		"fallback": "biskit:document-search",
	});
}

export default Component;
