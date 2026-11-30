import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zbieg4biu.css';
import '../../css/l/lmmfbo2mt.css';
import '../../css/t/t2qnvgbqi.css';
import '../../css/a/axrnp4b4f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="zbieg4biu"/><path class="lmmfbo2mt"/><path class="t2qnvgbqi"/><path class="axrnp4b4f"/></g>`,
		"fallback": "kineticons:gallery-vertical-end-filled",
	});
}

export default Component;
