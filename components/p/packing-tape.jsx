import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/ak5lk96eq.css';
import '../../css/q/qadeylqnb.css';
import '../../css/h/hwbs1645p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="ak5lk96eq"/><circle class="qadeylqnb"/><path class="hwbs1645p"/></g>`,
		"fallback": "siunta:packing-tape",
	});
}

export default Component;
