import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mr_fznbgt.css';
import '../../css/p/pzls95klc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mr_fznbgt"/><path class="pzls95klc"/></g>`,
		"fallback": "biskit:skirt",
	});
}

export default Component;
