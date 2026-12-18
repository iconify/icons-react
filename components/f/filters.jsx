import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/ks09m_b_f.css';
import '../../css/z/z2b4anfhn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ks09m_b_f"/><path class="z2b4anfhn"/></g>`,
		"fallback": "biskit:filters",
	});
}

export default Component;
