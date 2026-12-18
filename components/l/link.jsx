import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sdv4y7y5k.css';
import '../../css/s/s7ciiozer.css';
import '../../css/t/tokx6ighc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="sdv4y7y5k"/><path class="s7ciiozer"/><path class="tokx6ighc"/></g>`,
		"fallback": "biskit:link",
	});
}

export default Component;
