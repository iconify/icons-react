import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f0200--8n.css';
import '../../css/z/z-12d-87v.css';
import '../../css/v/vrmvnv57k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f0200--8n"/><path class="z-12d-87v"/><path class="vrmvnv57k"/>`,
		"fallback": "pikaicons:troubleshoot-duo-stroke",
	});
}

export default Component;
