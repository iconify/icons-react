import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gf6wvjbuk.css';
import '../../css/b/bn5v7kbwq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="gf6wvjbuk"/><rect class="bn5v7kbwq"/></g>`,
		"fallback": "lucide:regex",
	});
}

export default Component;
