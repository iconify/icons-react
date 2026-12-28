import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dfjn25bbd.css';
import '../../css/m/myg2gobto.css';
import '../../css/j/jpu8wybpy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="dfjn25bbd"/><path class="myg2gobto"/><path class="jpu8wybpy"/></g>`,
		"fallback": "kubai-line:trending-up-ai",
	});
}

export default Component;
