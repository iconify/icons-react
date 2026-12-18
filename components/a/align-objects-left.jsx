import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uexyv2b-p.css';
import '../../css/z/znj5buq1y.css';
import '../../css/b/b5nr-od8w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="uexyv2b-p"/><path class="znj5buq1y"/><path class="b5nr-od8w"/></g>`,
		"fallback": "biskit:align-objects-left",
	});
}

export default Component;
