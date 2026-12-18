import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/eq0x5bw-p.css';
import '../../css/x/x9he-gfvq.css';
import '../../css/m/m0mm7cbea.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="eq0x5bw-p"/><path class="x9he-gfvq"/><path class="m0mm7cbea"/>`,
		"fallback": "pikaicons:medical-file-duo-solid",
	});
}

export default Component;
