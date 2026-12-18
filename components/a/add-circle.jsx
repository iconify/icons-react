import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pm1ax2bjn.css';
import '../../css/t/tokx6ighc.css';
import '../../css/n/nqdrw-bsa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pm1ax2bjn"/><path class="tokx6ighc"/><path class="nqdrw-bsa"/></g>`,
		"fallback": "biskit:add-circle",
	});
}

export default Component;
