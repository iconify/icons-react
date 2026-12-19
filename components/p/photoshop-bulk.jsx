import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tth3z9bhk.css';
import '../../css/y/yww6pdbuq.css';
import '../../css/g/gyw6grbuk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="tth3z9bhk"/><path class="yww6pdbuq"/><path class="gyw6grbuk"/></g>`,
		"fallback": "fmicon:photoshop-bulk",
	});
}

export default Component;
