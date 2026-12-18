import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nsllv48lk.css';
import '../../css/m/mc5hajjvc.css';
import '../../css/h/hhfolg36z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="nsllv48lk"/><path class="mc5hajjvc"/><path class="hhfolg36z"/></g>`,
		"fallback": "biskit:heart-remove",
	});
}

export default Component;
