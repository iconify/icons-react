import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/yd63pwc5f.css';
import '../../css/i/iio-zpb5h.css';
import '../../css/m/mrameacqt.css';
import '../../css/j/jpu8wybpy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="yd63pwc5f"/><path class="iio-zpb5h"/><path class="mrameacqt"/><path class="jpu8wybpy"/></g>`,
		"fallback": "kubai-line:pipette-ai",
	});
}

export default Component;
