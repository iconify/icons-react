import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m75fnzmcd.css';
import '../../css/e/e5-saup_d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="m75fnzmcd"/><path class="e5-saup_d"/></g>`,
		"fallback": "biskit:pill-jar",
	});
}

export default Component;
